"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
// @ts-ignore: Bypassing Windows IDE WSL path resolution errors
import { SendIcon } from "lucide-react";
import { logRegistrationProps } from "@/app/actions";

interface RegistrationProps {
  onComplete: (name: string, teamName: string) => void;
}

export function Registration({ onComplete }: RegistrationProps) {
  const [name, setName] = useState("");
  const [teamName, setTeamName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const isValid = name.trim().length > 0 && teamName.trim().length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    setIsLoading(true);
    try {
      // Call Server Action to log to backend terminal
      await logRegistrationProps(name.trim(), teamName.trim());
      onComplete(name.trim(), teamName.trim());
    } catch (error) {
      console.error("Failed to register", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen z-20 px-4 w-full">
      <div className="max-w-md w-full comic-panel-border bg-black/60 p-8 rounded-2xl backdrop-blur-sm relative overflow-hidden">
        
        {/* Halftone decorative element inside the panel */}
        <div className="comic-halftone absolute inset-0 opacity-30 z-0 mix-blend-overlay"></div>
        
        <div className="relative z-10">
          <h1 className="font-dela text-3xl mb-2 text-center stroke-text tracking-widest text-white comic-float">
            Register
          </h1>
          <p className="font-comic text-white/80 text-center mb-8">
            Enter your details to begin the challenge.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-comic text-sm uppercase tracking-wider text-blue-400 font-bold">
                Participant Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full bg-black/40 border-2 border-white/20 rounded-lg p-3 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-colors font-sans text-white/90"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="teamName" className="font-comic text-sm uppercase tracking-wider text-green-400 font-bold">
                Team Name
              </label>
              <input
                id="teamName"
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="The Mavericks"
                className="w-full bg-black/40 border-2 border-white/20 rounded-lg p-3 focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/50 transition-colors font-sans text-white/90"
              />
            </div>

            <button
              type="submit"
              disabled={!isValid || isLoading}
              className={cn(
                "mt-4 flex items-center justify-center gap-2 px-6 py-4 font-dela uppercase tracking-widest rounded-lg transition-all w-full text-lg",
                isValid
                  ? "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)] hover:shadow-[0_0_25px_rgba(37,99,235,0.8)] hover:-translate-y-1" 
                  : "bg-gray-800 text-gray-500 cursor-not-allowed"
              )}
            >
              <span>{isLoading ? "Starting..." : "Begin Quest"}</span>
              {!isLoading && <SendIcon className="w-5 h-5" />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
