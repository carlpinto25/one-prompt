// src/model/Submission.ts

export interface Submission {
  id?: string;
  name: string;
  teamName: string;
  score: number;
  timeTaken: number; // In seconds
  outputPrompt: string;
  createdAt: Date;
}
