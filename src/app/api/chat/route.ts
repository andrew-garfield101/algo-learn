import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  // TODO: Integrate with Claude API once ANTHROPIC_API_KEY is set
  // import { getAIHint } from "@/lib/ai";
  // const reply = await getAIHint(problemDescription, userCode, body.message);

  const reply = `I'd be happy to help with that! Here's a hint: think about the problem step by step. What data structure could help you look up values efficiently? (AI integration pending — set ANTHROPIC_API_KEY in .env)`;

  return NextResponse.json({ reply });
}
