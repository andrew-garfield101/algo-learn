import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const problems = await prisma.problem.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(problems);
}

export async function POST(request: Request) {
  const body = await request.json();
  const problem = await prisma.problem.create({
    data: {
      title: body.title,
      slug: body.slug,
      description: body.description,
      difficulty: body.difficulty,
      category: body.category,
      starterCode: body.starterCode ?? "",
      testCases: JSON.stringify(body.testCases ?? []),
    },
  });
  return NextResponse.json(problem, { status: 201 });
}
