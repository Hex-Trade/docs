import { getDoc, getDocSlugs } from "@/lib/content";
import { canonicalizePlatformType } from "@/lib/platforms";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const resolved = canonicalizePlatformType(slug);

  if (!getDocSlugs().includes(resolved)) {
    return new Response("Not found", { status: 404 });
  }

  const doc = getDoc(resolved);
  return new Response(doc.content, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
