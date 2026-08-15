/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site is fully static SEO content, so export plain HTML the same way the
  // old build was deployed (Cloudflare Pages / Apache).
  output: "export",
  // Canonicals are /about-us/ style, so keep the directory-with-slash URLs.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
