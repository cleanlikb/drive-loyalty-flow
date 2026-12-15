import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Wordmark } from "@/components/wynback/brand";


// Only allow same-origin relative paths as post-auth targets, e.g. the OAuth
// consent URL. Prevents open-redirects via `?next=...`.
function safeNext(next: unknown): string | null {
  if (typeof next !== "string" || !next.startsWith("/") || next.startsWith("//")) return null;
  return next;
}

export const Route = createFileRoute("/auth")({
  ssr: false,
  validateSearch: (s: Record<string, unknown>) => ({
    next: typeof s.next === "string" ? s.next : undefined,
  }),
  beforeLoad: async ({ search }) => {
    // Dealership pages are retired: send visitors to the home page. Remove this line to restore.
    throw redirect({ href: "/", reloadDocument: true });
    const { data } = await supabase.auth.getUser();
    if (data.user) {
      const next = safeNext(search.next);
      if (next) throw redirect({ href: next });
      throw redirect({ to: "/dashboard" });
    }
  },
  component: AuthPage,
});

function AuthPage() {
  const { next } = Route.useSearch();
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const safeNextPath = safeNext(next);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signup") {
        const emailRedirectTo = window.location.origin + (safeNextPath ?? "/dashboard");
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo },
        });
        if (error) throw error;
        toast.success("Account created. Let's finish setting up your dealership.");
        if (safeNextPath) window.location.href = safeNextPath;
        else navigate({ to: "/onboarding" });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (safeNextPath) window.location.href = safeNextPath;
        else navigate({ to: "/dashboard" });
      }
    } catch (e: any) {
      toast.error(e?.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--wb-wash)] text-foreground">
      <header className="border-b bg-white">
        <div className="mx-auto flex h-16 w-full max-w-[1160px] items-center px-5 sm:px-8">
          <Link to="/" aria-label="Wynback home">
            <Wordmark />
          </Link>
        </div>
      </header>
      <main className="flex flex-1 items-start justify-center px-5 py-12 sm:items-center sm:py-16">
        <div className="w-full max-w-[420px]">
          <h1 className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em]">
            {mode === "signup" ? "Create your account" : "Sign in to Wynback"}
          </h1>
          <p className="mt-2 text-base text-muted-foreground">
            {mode === "signup"
              ? "Set up your dealership and start following up your past customers."
              : "Welcome back."}
          </p>
          <div className="mt-8 rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(11,26,38,0.06),0_24px_48px_-16px_rgba(11,26,38,0.22)] sm:p-8">
            <form onSubmit={submit} className="space-y-5">
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-[15px]">Work email</Label>
                <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className="h-11 text-base md:text-base" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-[15px]">Password</Label>
                <Input id="password" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "signup" ? "new-password" : "current-password"} className="h-11 text-base md:text-base" />
              </div>
              <Button type="submit" className="h-12 w-full rounded-[10px] text-[15px] font-semibold" disabled={loading}>
                {loading ? "Please wait…" : mode === "signup" ? "Create account" : "Sign in"}
              </Button>
            </form>
          </div>
          <button
            type="button"
            onClick={() => setMode(mode === "signup" ? "signin" : "signup")}
            className="mt-5 w-full text-center text-[15px] text-muted-foreground hover:text-foreground"
          >
            {mode === "signup" ? (
              <>Already have an account? <span className="font-semibold text-foreground underline underline-offset-4">Sign in</span></>
            ) : (
              <>New here? <span className="font-semibold text-foreground underline underline-offset-4">Create an account</span></>
            )}
          </button>
          <p className="mt-8 text-center text-xs text-muted-foreground">
            By continuing you agree to keep customer data lawful under UK GDPR. See our{" "}
            <Link to="/privacy" className="underline underline-offset-4 hover:text-foreground">privacy policy</Link>.
          </p>
        </div>
      </main>
    </div>
  );
}
