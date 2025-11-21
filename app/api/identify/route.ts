import { identifyHPRT1 } from "@/lib/agent";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const lines: string[] = Array.isArray(body?.lines) ? body.lines : [];
    if (!lines.length) {
      return new Response(JSON.stringify({ results: [] }), {
        headers: { "Content-Type": "application/json" },
        status: 200,
      });
    }
    const results = identifyHPRT1(lines.slice(0, 500)); // safety cap
    return new Response(JSON.stringify({ results }), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e?.message ?? "Bad request" }), {
      headers: { "Content-Type": "application/json" },
      status: 400,
    });
  }
}

