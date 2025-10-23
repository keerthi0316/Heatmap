import React, { useState } from "react";
import type { Grid } from "../types";

type Props = {
  gridSize: number;
  maxValue: number;
  setGridSize: (n: number) => void;
  setMaxValue: (v: number) => void;
  randomize: (seedless?: boolean) => void;
  reset: () => void;
  exportJSON: () => void;
  importJSON: (g: Grid) => void;
  animate: boolean;
  setAnimate: (b: boolean) => void;
};

const ControlsPanel: React.FC<Props> = ({
  gridSize,
  maxValue,
  setGridSize,
  setMaxValue,
  randomize,
  reset,
  exportJSON,
  importJSON,
  animate,
  setAnimate
}) => {
  const [fileError, setFileError] = useState<string | null>(null);

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target?.result as string);
        // basic validation
        if (!Array.isArray(parsed) || !Array.isArray(parsed[0])) {
          setFileError("Invalid format");
          return;
        }
        importJSON(parsed);
        setFileError(null);
      } catch {
        setFileError("Could not parse JSON");
      }
    };
    reader.readAsText(f);
    e.currentTarget.value = "";
  }

  return (
    <div className="bg-white/60 backdrop-blur-sm p-4 rounded-lg shadow-sm flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium w-20">Grid</label>
        <input
          type="range"
          min={4}
          max={40}
          value={gridSize}
          onChange={(e) => setGridSize(Number(e.target.value))}
          className="flex-1"
        />
        <div className="w-12 text-right text-sm">{gridSize}×{gridSize}</div>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm font-medium w-20">Max</label>
        <input
          type="range"
          min={10}
          max={500}
          value={maxValue}
          onChange={(e) => setMaxValue(Number(e.target.value))}
          className="flex-1"
        />
        <div className="w-12 text-right text-sm">{maxValue}</div>
      </div>

      <div className="flex gap-2">
        <button onClick={() => randomize()} className="px-3 py-1 rounded bg-blue-600 text-white text-sm">
          Random
        </button>
        <button onClick={() => randomize(true)} className="px-3 py-1 rounded bg-indigo-600 text-white text-sm">
          Random (seed)
        </button>
        <button onClick={reset} className="px-3 py-1 rounded border text-sm">
          Reset
        </button>
        <button onClick={exportJSON} className="px-3 py-1 rounded border text-sm">
          Export
        </button>
        <label className="px-3 py-1 rounded border text-sm cursor-pointer">
          Import
          <input onChange={handleImport} type="file" accept="application/json" className="hidden" />
        </label>
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={animate} onChange={(e) => setAnimate(e.target.checked)} />
          <span>Animate</span>
        </label>
        <div className="text-xs text-red-500">{fileError}</div>
      </div>
    </div>
  );
};

export default ControlsPanel;
