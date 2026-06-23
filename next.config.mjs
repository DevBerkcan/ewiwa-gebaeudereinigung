/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Designs nutzen ausschließlich CSS-/SVG-Platzhalter; echte Objektfotos
  // später in /public ablegen und über next/image einbinden.
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
