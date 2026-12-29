// NEXT_PUBLIC_DASAR hanya diisi saat membangun untuk GitHub Pages (.github/workflows/pages.yml), misalnya "/medalis-demo-".
const dasar = process.env.NEXT_PUBLIC_DASAR;
/** @type {import('next').NextConfig} */
const nextConfig = { turbopack: { root: import.meta.dirname }, ...(dasar && { output: "export", basePath: dasar }) };
export default nextConfig;
