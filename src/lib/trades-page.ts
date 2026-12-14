// The Wynback trades website (a copy of public/trades/index.html), served as the home page.
// Its relative asset paths are pointed at /trades/ so the page works at "/".
import raw from "./trades-page.html?raw";

export const tradesPageHtml = raw
  .replace(/(href|src)="(assets\/|favicon\.svg|share\.jpg)/g, '$1="/trades/$2')
  .replace(/content="share\.jpg"/g, 'content="/trades/share.jpg"');
