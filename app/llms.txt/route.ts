import { NextResponse } from "next/server";
import { buildLlmsTxt, llmsTextHeaders } from "@/lib/llms";

export const dynamic = "force-static";

export function GET() {
  return new NextResponse(buildLlmsTxt(), {
    headers: llmsTextHeaders(),
  });
}
