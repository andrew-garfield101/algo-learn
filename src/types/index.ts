export type Difficulty = "easy" | "medium" | "hard";

export type SubmissionStatus = "accepted" | "wrong" | "error";

export type ChatRole = "user" | "assistant";

export interface Problem {
  id: string;
  title: string;
  slug: string;
  description: string;
  difficulty: Difficulty;
  category: string;
  starterCode: string;
  testCases: TestCase[];
}

export interface TestCase {
  input: string;
  expected: string;
}

export interface Submission {
  id: string;
  userId: string;
  problemId: string;
  code: string;
  status: SubmissionStatus;
  runtime: number | null;
  createdAt: Date;
}

export interface UserProgress {
  id: string;
  userId: string;
  problemId: string;
  attempts: number;
  bestTime: number | null;
  solved: boolean;
  lastAttemptAt: Date;
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: Date;
}
