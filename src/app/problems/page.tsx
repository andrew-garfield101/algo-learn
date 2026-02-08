import ProblemList from "@/components/problems/ProblemList";
import { BookOpen, Filter } from "lucide-react";
import type { Problem } from "@/types";

const mockProblems: Problem[] = [
  {
    id: "1",
    title: "Two Sum",
    slug: "two-sum",
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    difficulty: "easy",
    category: "Arrays & Hashing",
    starterCode: "function twoSum(nums, target) {\n  // your code here\n}",
    testCases: [
      { input: "nums = [2,7,11,15], target = 9", expected: "[0,1]" },
      { input: "nums = [3,2,4], target = 6", expected: "[1,2]" },
    ],
  },
  {
    id: "2",
    title: "Valid Parentheses",
    slug: "valid-parentheses",
    description:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    difficulty: "easy",
    category: "Stacks",
    starterCode: "function isValid(s) {\n  // your code here\n}",
    testCases: [
      { input: 's = "()"', expected: "true" },
      { input: 's = "()[]{}"', expected: "true" },
      { input: 's = "(]"', expected: "false" },
    ],
  },
  {
    id: "3",
    title: "Longest Substring Without Repeating Characters",
    slug: "longest-substring",
    description:
      "Given a string s, find the length of the longest substring without repeating characters.",
    difficulty: "medium",
    category: "Sliding Window",
    starterCode:
      "function lengthOfLongestSubstring(s) {\n  // your code here\n}",
    testCases: [
      { input: 's = "abcabcbb"', expected: "3" },
      { input: 's = "bbbbb"', expected: "1" },
    ],
  },
  {
    id: "4",
    title: "Merge K Sorted Lists",
    slug: "merge-k-sorted-lists",
    description:
      "You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.",
    difficulty: "hard",
    category: "Linked Lists",
    starterCode: "function mergeKLists(lists) {\n  // your code here\n}",
    testCases: [
      {
        input: "lists = [[1,4,5],[1,3,4],[2,6]]",
        expected: "[1,1,2,3,4,4,5,6]",
      },
    ],
  },
];

export default function ProblemsPage() {
  const totalProblems = mockProblems.length;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-muted text-brand">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Problems</h1>
            <p className="text-sm text-muted-foreground">
              {totalProblems} problems available
            </p>
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div className="mb-5 flex items-center gap-2">
        <button className="inline-flex items-center gap-1.5 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-soft transition-colors hover:text-foreground hover:border-brand/20">
          <Filter className="h-3 w-3" />
          All
        </button>
        <button className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-100">
          Easy
        </button>
        <button className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700 transition-colors hover:bg-amber-100">
          Medium
        </button>
        <button className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100">
          Hard
        </button>
      </div>

      {/* Problem list */}
      <ProblemList problems={mockProblems} />
    </div>
  );
}
