"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
// @ts-ignore: Bypassing Windows IDE WSL path resolution errors
import { Globe, Code, Play } from "lucide-react";

interface WebsitePreviewProps {
  htmlCode?: string;
  isOutput?: boolean;
}

export function WebsitePreview({ htmlCode, isOutput = false }: WebsitePreviewProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className={cn(
        "comic-panel-border rounded-xl overflow-hidden flex flex-col bg-black/40 h-full min-h-[500px] w-full",
        isOutput ? "border-green-500/50" : "border-blue-500/50"
      )}>
        <div className="bg-black/60 p-3 border-b border-white/10 flex justify-between items-center z-10">
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/10 font-dela text-sm">
              <Play className="w-4 h-4" /> Live Preview
            </button>
          </div>
        </div>
        <div className="flex-grow relative flex items-center justify-center p-4"></div>
      </div>
    );
  }

  return (
    <div className={cn(
      "comic-panel-border rounded-xl overflow-hidden flex flex-col bg-black/40 h-full min-h-[500px] w-full",
      isOutput ? "border-green-500/50" : "border-blue-500/50"
    )}>
      <div className="bg-black/60 p-3 border-b border-white/10 flex justify-between items-center z-10">
        <div className="flex items-center gap-2 bg-black/40 rounded-lg p-1">
          <button
            onClick={() => setViewMode('preview')}
            className={cn(
              "flex items-center gap-2 px-4 py-1.5 rounded-md font-dela text-sm transition-all",
              viewMode === 'preview' ? "bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)]" : "hover:bg-white/10 opacity-70"
            )}
          >
            <Play className="w-4 h-4" /> Preview
          </button>
          <button
            onClick={() => setViewMode('code')}
            className={cn(
              "flex items-center gap-2 px-4 py-1.5 rounded-md font-dela text-sm transition-all",
              viewMode === 'code' ? "bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)]" : "hover:bg-white/10 opacity-70"
            )}
          >
            <Code className="w-4 h-4" /> Code
          </button>
        </div>
        {isOutput && htmlCode && (
          <span className="bg-green-600 text-xs px-2 py-1 rounded-full font-dela animate-pulse">GENERATED</span>
        )}
      </div>
      <div className="flex-grow relative flex items-center justify-center p-0 bg-white/5">
        {htmlCode ? (
          viewMode === 'preview' ? (
            <iframe
              srcDoc={htmlCode}
              title="Website Preview"
              className="w-full h-full border-none bg-white"
              sandbox="allow-scripts"
            />
          ) : (
            <div className="w-full h-full p-6 bg-black/80 font-mono text-sm text-green-400 overflow-auto text-left">
              <pre className="whitespace-pre-wrap break-all">{htmlCode}</pre>
            </div>
          )
        ) : (
          <div className="flex flex-col items-center justify-center opacity-50 space-y-4 p-8">
            <Globe className={cn("w-16 h-16", isOutput ? "animate-pulse" : "comic-float")} />
            <p className="font-comic text-center max-w-[250px] text-lg">
              {isOutput ? "Awaiting your prompt submission to generate the website..." : "Ready to build your website..."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
