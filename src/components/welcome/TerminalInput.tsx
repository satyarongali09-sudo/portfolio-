"use client";

import type { FormEvent, KeyboardEvent, RefObject } from "react";

interface TerminalInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
  onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void;
  inputRef: RefObject<HTMLInputElement | null>;
}

export function TerminalInput({
  value,
  onChange,
  onSubmit,
  onKeyDown,
  inputRef,
}: TerminalInputProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex items-center gap-2 pt-3 mt-2 border-t border-white/10 font-mono text-[12.5px] sm:text-[13px]"
    >
      <label htmlFor="portfolio-terminal-input" className="text-[#6ce59c] font-bold shrink-0 select-none">
        satya@xp:~$
      </label>

      <div className="relative flex-1 min-w-0 flex items-center">
        <input
          id="portfolio-terminal-input"
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          aria-label="Terminal command input"
          placeholder="Type a command (try 'help')..."
          className="w-full bg-transparent text-[#f5f8ff] placeholder:text-[#7f93ad] focus:outline-none caret-[#6ce59c]"
        />
        {value.length === 0 && (
          <span aria-hidden="true" className="xp-terminal-cursor ml-1 shrink-0" />
        )}
      </div>
    </form>
  );
}
