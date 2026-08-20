"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
// @ts-ignore: Bypassing Windows IDE WSL path resolution errors
import { ImageIcon } from "lucide-react";

interface ImagePreviewProps {
  imageUrl?: string;
  title: string;
  isOutput?: boolean;
}

export function ImagePreview({ imageUrl, title, isOutput = false }: ImagePreviewProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className={cn(
        "comic-panel-border rounded-xl overflow-hidden flex flex-col bg-black/40 h-full min-h-[400px]",
        isOutput ? "border-green-500/50" : "border-blue-500/50"
      )}>
        <div className="bg-black/60 p-3 border-b border-white/10 flex justify-between items-center z-10">
          <h2 className="font-comic text-lg uppercase tracking-wider">{title}</h2>
        </div>
        <div className="flex-grow relative flex items-center justify-center p-4">
           {/* Empty placeholder during SSR */}
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "comic-panel-border rounded-xl overflow-hidden flex flex-col bg-black/40 h-full min-h-[400px]",
      isOutput ? "border-green-500/50" : "border-blue-500/50"
    )}>
      <div className="bg-black/60 p-3 border-b border-white/10 flex justify-between items-center z-10">
        <h2 className="font-comic text-lg uppercase tracking-wider">{title}</h2>
        {isOutput && (
          <span className="bg-green-600 text-xs px-2 py-1 rounded-full font-dela animate-pulse">RESULT</span>
        )}
      </div>
      <div className="flex-grow relative flex items-center justify-center p-4">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-contain comic-panel-border rounded-sm bg-black/80"
          />
        ) : (
          <div className="flex flex-col items-center justify-center opacity-50 space-y-4">
            <ImageIcon className={cn("w-16 h-16", isOutput ? "animate-pulse" : "comic-float")} />
            <p className="font-comic text-center max-w-[200px]">
              {isOutput ? "Awaiting your prompt submission..." : "Loading target image..."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
