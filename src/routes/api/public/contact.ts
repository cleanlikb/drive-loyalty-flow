import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const CONTACT_EMAIL = "kit@wynback.co.uk";
const CONTACT_SENDER = "notifications@reply.wynback.co.uk";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().toLowerCase().email().max(200),
  dealership: z.string().trim().max(150).default(""),
  message: z.string().trim().min(1).max(5000),
  website: z.string().trim().max(200).default(""),
});

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Please complete the form and try again." }, { status: 400 });
        }

        const parsed = contactSchema.safeParse(body);
        if (!parsed.success) {
          return Response.json(
            { error: "Please check your name, email address and message, then try again." },
            { status: 400 },
          );
        }

        // A hidden field catches basic automated submissions without bothering visitors.
        if (parsed.data.website) {
          return Response.json({ ok: true, notificationSent: false });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const db = supabaseAdmin as any;
        const { data: submission, error: insertError } = await db
          .from("contact_submissions")
          .insert({
            name: parsed.data.name,
            email: parsed.data.email,
            dealership: parsed.data.dealership || null,
            message: parsed.data.message,
          })
          .select("id")
          .single();

        if (insertError || !submission?.id) {
          console.error("Contact submission could not be saved", insertError?.message);
          return Response.json(
            { error: "We couldn't send your message just now. Please try again or email kit@wynback.co.uk." },
            { status: 500 },
          );
        }

        try {
          const { plainTextToHtml, sendResendEmail } = await import("@/lib/resend.server");
          const dealership = parsed.data.dealership || "Not provided";
          const text = [
            `Name: ${parsed.data.name}`,
            `Dealership: ${dealership}`,
            `Email: ${parsed.data.email}`,
            "",
            parsed.data.message,
            "",
            "Reply directly to this email to respond to the sender.",
          ].join("\n");
          const subject = `Website enquiry from ${parsed.data.name}${parsed.data.dealership ? ` — ${parsed.data.dealership}` : ""}`;
          const { resendEmailId } = await sendResendEmail({
            to: CONTACT_EMAIL,
            from: `Wynback website <${CONTACT_SENDER}>`,
            replyTo: parsed.data.email,
            subject,
            text,
            html: plainTextToHtml(text),
            tags: [
              { name: "source", value: "contact_form" },
              { name: "submission_id", value: submission.id },
            ],
          });

          await db
            .from("contact_submissions")
            .update({
              notification_sent_at: new Date().toISOString(),
              notification_message_id: resendEmailId,
            })
            .eq("id", submission.id);

          return Response.json({ ok: true, notificationSent: true });
        } catch (error) {
          const message = error instanceof Error ? error.message : "Email notification failed";
          console.error("Contact enquiry saved but email notification failed", message);
          await db
            .from("contact_submissions")
            .update({ notification_error: message.slice(0, 500) })
            .eq("id", submission.id);

          // The enquiry is safely stored even if the email provider is unavailable.
          return Response.json({ ok: true, notificationSent: false });
        }
      },
    },
  },
});
