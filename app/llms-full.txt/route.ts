import { NextResponse } from "next/server";
import { buildLlmsFullTxt, llmsTextHeaders } from "@/lib/llms";

export const dynamic = "force-static";

export function GET() {
  return new NextResponse(buildLlmsFullTxt(), {
    headers: llmsTextHeaders(),
  });
}
