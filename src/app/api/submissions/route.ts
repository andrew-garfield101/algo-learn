import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const body = await request.json();

  // TODO: Actually run the code against test cases (e.g. via Judge0)
  const status = "accepted"; // placeholder

  const submission = await prisma.submission.create({
    data: {
      userId: body.userId,
      problemId: body.problemId,
      code: body.code,
      status,
    },
  });

  return NextResponse.json(submission, { status: 201 });
}
