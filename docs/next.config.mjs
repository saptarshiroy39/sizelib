import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/:path*.md",
        destination: "/llms.mdx/:path*.md",
      },
      {
        source: "/:path((?!robots\\.txt$|llms(?:-full)?\\.txt$).*)\\.txt",
        destination: "/llms.mdx/:path.txt",
      },
    ];
  },
};

export default withMDX(config);
