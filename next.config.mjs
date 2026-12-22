import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const config = {
  poweredByHeader: false,
  devIndicators: false,
  redirects() {
    return [
      // The old consulting post earned most of the previous site's search impressions.
      { source: "/blog/ecommerce-consulting", destination: "/magazine/fashion-ecommerce-consultant", permanent: true },
      { source: "/bio", destination: "/klim-yadrintsev", permanent: true },
      { source: "/blog", destination: "/magazine", permanent: true },
      ...["/blog/:path+", "/landing/:path*"].map((source) => ({ source, destination: "/", permanent: false })),
    ];
  },
  headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    }];
  },
};

const withMDX = createMDX({
  options: { remarkPlugins: ["remark-gfm"], rehypePlugins: ["rehype-slug"] },
});

export default withMDX(config);
