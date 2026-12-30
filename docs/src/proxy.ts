import { NextRequest, NextResponse } from "next/server";
import { isMarkdownPreferred, rewritePath } from "fumadocs-core/negotiation";

const { rewrite: rewriteDocs } = rewritePath(
  "/docs{/*path}",
  "/llms.mdx/docs{/*path}.md",
);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.endsWith(".md")) {
    return NextResponse.next();
  }

  const result = isMarkdownPreferred(request) && rewriteDocs(pathname);

  if (result) {
    return NextResponse.rewrite(new URL(result, request.nextUrl), {
      headers: { Vary: "Accept" },
    });
  }

  const response = NextResponse.next();
  if (pathname === "/docs" || pathname.startsWith("/docs/")) {
    response.headers.append("Vary", "Accept");
  }
  return response;
}

export const config = {
  matcher: ["/docs", "/docs/:path*"],
};
