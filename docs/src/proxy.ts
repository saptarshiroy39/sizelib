import { NextRequest, NextResponse } from "next/server";
import { isMarkdownPreferred, rewritePath } from "fumadocs-core/negotiation";

const { rewrite: rewriteDocs } = rewritePath("/*path", "/llms.mdx/*path.md");

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname === "/" ||
    pathname.startsWith("/api/") ||
    /\.(md|txt)$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  const result = isMarkdownPreferred(request) && rewriteDocs(pathname);

  if (result) {
    return NextResponse.rewrite(new URL(result, request.nextUrl), {
      headers: { Vary: "Accept" },
    });
  }

  return NextResponse.next();
}
