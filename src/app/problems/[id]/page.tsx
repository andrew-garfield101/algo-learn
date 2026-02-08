"use client";

import ProblemDescription from "@/components/problems/ProblemDescription";
import CodeEditor from "@/components/problems/CodeEditor";
import AiChat from "@/components/chat/AiChat";
import type { Problem } from "@/types";

const mockProblem: Problem = {
  id: "1",
  title: "Two Sum",
  slug: "two-sum",
  description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.`,
  difficulty: "easy",
  category: "Arrays & Hashing",
  starterCode: `function twoSum(nums, target) {
  // your code here
}`,
  testCases: [
    { input: "nums = [2,7,11,15], target = 9", expected: "[0,1]" },
    { input: "nums = [3,2,4], target = 6", expected: "[1,2]" },
    { input: "nums = [3,3], target = 6", expected: "[0,1]" },
  ],
};

export default function ProblemPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div className="flex h-[calc(100vh-3.5rem)]">
      {/* Left panel: Problem description */}
      <div className="w-[35%] min-w-[300px] overflow-y-auto border-r bg-card">
        <ProblemDescription problem={mockProblem} />
      </div>

      {/* Center panel: Code editor */}
      <div className="flex-1 min-w-[400px]">
        <CodeEditor
          starterCode={mockProblem.starterCode}
          onSubmit={(code) => {
            console.log("Submitted code for problem", params.id, code);
          }}
        />
      </div>

      {/* Right panel: AI chat */}
      <div className="w-[25%] min-w-[280px] border-l">
        <AiChat problemId={params.id} />
      </div>
    </div>
  );
}
