import type { NextConfig } from "next";

const securityHeaders = [
  // Empêche le site d'être affiché dans une iframe (clickjacking)
  { key: "X-Frame-Options", value: "DENY" },
  // Empêche le navigateur de deviner le type MIME
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Limite les infos envoyées dans le header Referer
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Désactive les APIs sensibles non utilisées
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  // Force HTTPS (pris en compte une fois servi en HTTPS)
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // CSP — autorise uniquement nos origines + Unsplash pour les images
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'", // Next.js dev/Turbopack nécessite inline+eval
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "media-src 'self'",
      "connect-src 'self' https://form.taxi", // envoi des formulaires par email (src/lib/forms.ts)
      "object-src 'none'",
      "frame-src 'self' https://calendly.com", // embed Calendly (page /audit)
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Autorise le cache-buster ?v=2 sur les images locales (et rien d'autre)
    localPatterns: [
      { pathname: "/assistants/**", search: "" },
      { pathname: "/cockpit/**", search: "" },
      { pathname: "/seo/**", search: "" },
    ],
    formats: ["image/avif", "image/webp"],
  },
  // Anciennes adresses du site, redirigées vers les nouvelles pages
  async redirects() {
    return [
      { source: "/produits", destination: "/assistants", permanent: true },
      { source: "/comment-ca-marche", destination: "/", permanent: true },
      { source: "/ce-que-ca-vous-rapporte", destination: "/tarifs", permanent: true },
      { source: "/faq", destination: "/tarifs#questions", permanent: true },
      { source: "/audit", destination: "/diagnostic", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
