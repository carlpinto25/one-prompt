"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
// @ts-ignore: Bypassing Windows IDE WSL path resolution errors
import { SendIcon, AlertCircle } from "lucide-react";

interface PromptEditorProps {
  onSubmit: (prompt: string) => void;
  isLocked: boolean;
}

export function PromptEditor({ onSubmit, isLocked }: PromptEditorProps) {
  const [prompt, setPrompt] = useState("");
  const [isMounted, setIsMounted] = useState(false);

  // We use useEffect to set isMounted to true
  // This ensures the component only renders its full interactive state on the client
  // preventing hydration mismatches from random icons or client-specific checks
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const words = prompt.trim().split(/\s+/).filter(w => w.length > 0);
  const wordCount = words.length;

  const isValid = wordCount >= 1;

  if (!isMounted) {
    return (
      <div className={cn(
        "comic-panel-border bg-black/50 p-6 rounded-xl flex flex-col h-full",
        isLocked ? "opacity-75 pointer-events-none" : ""
      )}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-comic text-xl uppercase tracking-wider flex items-center gap-2">
            Your Prompt
          </h2>
        </div>
        <div className="flex-grow w-full bg-black/40 border-2 border-white/20 rounded-lg p-4"></div>
      </div>
    );
  }

  return (
    <div className={cn(
      "comic-panel-border bg-black/50 p-6 rounded-xl flex flex-col h-full",
      isLocked ? "opacity-75 pointer-events-none" : ""
    )}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-comic text-xl uppercase tracking-wider flex items-center gap-2">
          Your Prompt
        </h2>
        <div className={cn(
          "px-3 py-1 rounded-full text-sm font-bold comic-panel-border border-2",
          isValid ? "bg-green-500/20 text-green-400 border-green-500/50" : "bg-yellow-500/20 text-yellow-400 border-yellow-500/50"
        )}>
          {wordCount} words
        </div>
      </div>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        disabled={isLocked}
        placeholder="Describe the website you want to build in detail..."
        className="flex-grow w-full bg-black/40 border-2 border-white/20 rounded-lg p-4 resize-none focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-colors font-sans text-lg text-white/90"
      />

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm opacity-80">
          {!isValid && !isLocked && (
            <>
              <AlertCircle className="w-4 h-4 text-yellow-400" />
              <span className="text-yellow-400 font-comic">
                Please enter a prompt
              </span>
            </>
          )}
          {isValid && !isLocked && (
            <span className="text-green-400 font-comic animate-pulse">Ready to generate!</span>
          )}
        </div>

        <button
          disabled={!isValid || isLocked}
          onClick={() => onSubmit(prompt)}
          className={cn(
            "flex items-center gap-2 px-6 py-3 font-dela uppercase tracking-widest rounded-lg transition-all",
            isValid && !isLocked
              ? "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)] hover:shadow-[0_0_25px_rgba(37,99,235,0.8)] hover:-translate-y-1"
              : "bg-gray-800 text-gray-500 cursor-not-allowed"
          )}
        >
          <span>Generate</span>
          <SendIcon className="w-4 h-4" />
        </button>
      </div>

      {isLocked && (
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] rounded-xl flex items-center justify-center z-20">
          <div className="comic-panel-border bg-black/90 p-6 rounded-xl transform -rotate-3 comic-float outline-2 outline-white text-center">
            <h3 className="font-dela text-2xl text-red-500 stroke-text mb-2">LOCKED!</h3>
            <p className="font-comic text-white/80">No more edits allowed.</p>
          </div>
        </div>
      )}
    </div>
  );
}
