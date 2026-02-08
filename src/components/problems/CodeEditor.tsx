"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw, Terminal, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeEditorProps {
  starterCode: string;
  onSubmit?: (code: string) => void;
}

export default function CodeEditor({ starterCode, onSubmit }: CodeEditorProps) {
  const [code, setCode] = useState(starterCode);
  const [running, setRunning] = useState(false);

  function handleRun() {
    setRunning(true);
    onSubmit?.(code);
    setTimeout(() => setRunning(false), 1000);
  }

  return (
    <div className="flex h-full flex-col bg-[#1e1e1e]">
      {/* Editor Header */}
      <div className="flex items-center justify-between border-b border-[#333] bg-[#252526] px-4 py-2">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-zinc-400" />
          <span className="text-sm font-medium text-zinc-300">Solution</span>
          <span className="rounded bg-zinc-700 px-1.5 py-0.5 text-[10px] text-zinc-400">
            JavaScript
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCode(starterCode)}
            className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-zinc-200"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
          <Button
            size="sm"
            onClick={handleRun}
            disabled={running}
            className={cn(
              "gap-1.5 text-xs font-semibold",
              "bg-emerald-600 text-white hover:bg-emerald-500",
              "shadow-[0_0_12px_rgba(16,185,129,0.3)]",
              "transition-all duration-200 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
            )}
          >
            {running ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <Play className="h-3 w-3" />
            )}
            {running ? "Running..." : "Run Code"}
          </Button>
        </div>
      </div>

      {/* Keyboard shortcut hint */}
      <div className="flex items-center justify-end bg-[#1e1e1e] px-4 py-1">
        <span className="text-[10px] text-zinc-600">
          Ctrl+Enter to run
        </span>
      </div>

      {/* Editor */}
      <div className="flex-1">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          value={code}
          onChange={(value) => setCode(value ?? "")}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "var(--font-mono), JetBrains Mono, monospace",
            lineNumbers: "on",
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            padding: { top: 12 },
            renderLineHighlight: "gutter",
            cursorBlinking: "smooth",
            smoothScrolling: true,
          }}
        />
      </div>
    </div>
  );
}
