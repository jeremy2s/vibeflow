"use client";

import { FileText } from "lucide-react";

interface NoteAreaProps {
  notes: string;
  setNotes: (notes: string) => void;
}

export function NoteArea({ notes, setNotes }: NoteAreaProps) {
  const wordCount = notes.trim() ? notes.trim().split(/\s+/).length : 0;

  return (
    <div className="bg-surface-base border border-border-subtle rounded-lg overflow-hidden flex flex-col flex-1 animate-slide-up delay-4 min-h-[200px] sm:min-h-0">
      {/* Header */}
      <div className="flex items-center justify-between p-3 sm:p-4 border-b border-border-subtle">
        <div className="flex items-center gap-2">
          <FileText size={14} className="text-content-muted sm:w-4 sm:h-4" />
          <h2 className="font-display text-base sm:text-lg text-content-primary">
            Notes
          </h2>
        </div>
        {wordCount > 0 && (
          <span className="text-content-muted text-[10px] sm:text-xs">
            {wordCount} {wordCount === 1 ? "word" : "words"}
          </span>
        )}
      </div>

      {/* Textarea */}
      <div className="flex-1 p-2.5 sm:p-3">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Capture your thoughts..."
          className="
            w-full h-full min-h-[140px] sm:min-h-[180px]
            bg-surface-elevated
            border border-border-subtle
            rounded-md
            px-3 sm:px-4 py-2.5 sm:py-3
            text-sm text-content-primary leading-relaxed
            placeholder-content-muted
            focus:outline-none focus:border-border
            resize-none
            transition-colors duration-150
          "
          style={{ fontFamily: "var(--font-body)" }}
        />
      </div>
    </div>
  );
}
