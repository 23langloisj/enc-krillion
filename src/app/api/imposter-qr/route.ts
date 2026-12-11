import QRCode from "qrcode";

// QR for the Imposter host screen. Imposter is a static page (public/imposter.html),
// so it can't bundle the qrcode package itself; it loads this as an <img>.
// Only takes a game code, so it can't be used to make QR codes for other links.

const CODE = /^[A-HJ-NP-Z2-9]{8}$/;

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = (url.searchParams.get("code") ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!CODE.test(code)) return new Response("Bad code", { status: 400 });
  const target = `${url.origin}/imposter#join-${code.slice(0, 4)}-${code.slice(4)}`;
  const svg = await QRCode.toString(target, { type: "svg", margin: 1, color: { dark: "#2b0c1b", light: "#ffffff" } });
  return new Response(svg, {
    headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=31536000, immutable" },
  });
}
