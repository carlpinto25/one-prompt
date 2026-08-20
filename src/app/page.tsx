"use client";

import { useState } from "react";
import { Timer } from "@/components/Timer";
import { WebsitePreview } from "@/components/WebsitePreview";
import { PromptEditor } from "@/components/PromptEditor";
import { Registration } from "@/components/Registration";

import { db } from "@/db/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { logRegistrationProps } from "./actions";

export default function Home() {
  const [isRegistered, setIsRegistered] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedHtml, setGeneratedHtml] = useState<string | null>(null);

  // Participant state
  const [participant, setParticipant] = useState({ name: "", teamName: "" });
  const [timeLeft, setTimeLeft] = useState(10 * 60);

  const handleRegistrationComplete = (name: string, teamName: string) => {
    setParticipant({ name, teamName });
    setIsRegistered(true);
  };

  const handleTimeUp = () => {
    setIsLocked(true);
  };

  const handlePromptSubmit = async (prompt: string) => {
    setIsLocked(true);
    setIsGenerating(true);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    const timeTakenSeconds = (10 * 60) - timeLeft;
    const score = timeLeft > 0 ? Math.floor(timeLeft / 10) : 0;

    addDoc(collection(db, "submissions"), {
      name: participant.name,
      teamName: participant.teamName,
      score: score,
      timeRemaining: formattedTime,
      timeTakenSeconds: timeTakenSeconds,
      outputPrompt: prompt,
      createdAt: serverTimestamp(),
    }).then(() => {
      console.log("Submission stored successfully!");
    }).catch((error) => {
      console.error("Error storing submission:", error);
    });

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok || !res.body) throw new Error("API error");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setGeneratedHtml(accumulated);
      }
    } catch (error) {
      console.error("Error generating HTML:", error);
      setGeneratedHtml("<h1 style='font-family:sans-serif;padding:2rem;color:red'>Generation failed. Please check the API key and try again.</h1>");
    } finally {
      setIsGenerating(false);
    }
  };

  if (!isRegistered) {
    return <Registration onComplete={handleRegistrationComplete} />;
  }

  return (
    <div className="min-h-screen p-4 md:p-8 pt-6 flex flex-col max-w-[1600px] mx-auto overflow-x-hidden">
      {/* Header section */}
      <header className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4 z-10">
        <div>
          <h1 className="font-dela text-4xl md:text-6xl mb-2 uppercase stroke-text tracking-widest comic-float filter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            One Prompt
          </h1>
          <h2 className="font-dela text-3xl md:text-4xl text-blue-400 uppercase tracking-widest ml-4 sm:ml-12 filter drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]">
            One Shot
          </h2>
        </div>

        <Timer onTimeUp={handleTimeUp} isLocked={isLocked} onTimeChange={setTimeLeft} />
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-grow z-10 pb-8 place-items-stretch">

        {/* Left Column: Prompt Editor */}
        <div className="lg:col-span-4 flex flex-col h-[600px] lg:h-[700px]">
          <PromptEditor
            onSubmit={handlePromptSubmit}
            isLocked={isLocked}
          />
        </div>

        {/* Middle Column: Target Screenshot */}
        <div className="lg:col-span-4 flex flex-col h-[600px] lg:h-[700px]">
          <div className="comic-panel-border rounded-xl flex flex-col bg-black/40 h-full border-purple-500/50 w-full overflow-hidden">
            <div className="bg-black/60 p-3 border-b border-white/10 flex justify-between items-center z-10 shrink-0">
              <span className="font-dela text-sm text-purple-400">Target Design</span>
            </div>

            <div className="flex-grow relative flex items-center justify-center p-4 bg-white/5 opacity-80">
              {/* Placeholder for the Target Screenshot provided to the user */}
              <div className="text-center font-comic text-white/50 space-y-2">
                <p>Website Screenshot to Replicate</p>
                <p className="text-xs">(Provided by organizers)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Preview */}
        <div className="lg:col-span-4 flex flex-col h-[600px] lg:h-[700px]">
          <WebsitePreview
            isOutput={true}
            htmlCode={isGenerating ? undefined : (generatedHtml ?? undefined)}
          />
          {isGenerating && (
            <div className="mt-2 text-center font-comic text-green-400 text-sm animate-pulse">
              ✨ Generating website with Gemini...
            </div>
          )}
        </div>

      </div>

      {/* Footer Instructions / Rule Book Snippet */}
      <footer className="mt-auto comic-panel-border bg-black/60 p-4 rounded-xl flex items-center justify-center gap-4 z-10 opacity-80 backdrop-blur-sm mx-auto w-full max-w-4xl text-center">
        <span className="font-dela text-yellow-500 tracking-wider">RULES:</span>
        <span className="font-comic text-white/80 hidden sm:inline">1 Prompt. 10 Minutes. No rewrites.</span>
        <span className="font-comic text-white/80 sm:hidden">1 Prompt • 10 Mins</span>
      </footer>

    </div>
  );
}
