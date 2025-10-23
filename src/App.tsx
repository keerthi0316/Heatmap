import React, { useCallback, useEffect, useState } from "react";
import HeatmapGrid from "./components/HeatmapGrid";
import ControlsPanel from "./components/ControlsPanel";
import Legend from "./components/Legend";
import { makeEmptyGrid, cloneGrid } from "./components/utils";
import type { Grid } from "./types";

const defaultSize = 10;
const defaultMax = 100;

function seededRandom(seed: number) {
  // simple LCG
  let t = seed % 2147483647;
  if (t <= 0) t += 2147483646;
  return () => {
    t = (t * 16807) % 2147483647;
    return (t - 1) / 2147483646;
  };
}

export default function App() {
  const [gridSize, setGridSize] = useState<number>(defaultSize);
  const [maxValue, setMaxValue] = useState<number>(defaultMax);
  const [grid, setGrid] = useState<Grid>(() => makeEmptyGrid(defaultSize, 0));
  const [animate, setAnimate] = useState(true);
  const [increaseStep] = useState(10);
  const [hoverStep] = useState(2);

  // resize grid when gridSize changes while keeping existing data where possible
  useEffect(() => {
    setGrid((prev) => {
      const next = makeEmptyGrid(gridSize, 0);
      for (let r = 0; r < Math.min(prev.length, gridSize); r++) {
        for (let c = 0; c < Math.min(prev[0].length, gridSize); c++) {
          next[r][c] = prev[r][c];
        }
      }
      return next;
    });
  }, [gridSize]);

  const reset = useCallback(() => setGrid(makeEmptyGrid(gridSize, 0)), [gridSize]);

  const randomize = useCallback(
    (seedless?: boolean) => {
      const out = makeEmptyGrid(gridSize, 0);
      const rand = seedless ? Math.random : seededRandom(Date.now() % 1000000);
      for (let r = 0; r < gridSize; r++) {
        for (let c = 0; c < gridSize; c++) {
          out[r][c] = Math.round(rand() * maxValue);
        }
      }
      setGrid(out);
    },
    [gridSize, maxValue]
  );

  const exportJSON = useCallback(() => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(grid)], { type: "application/json" }));
    a.download = `heatmap-${gridSize}x${gridSize}.json`;
    a.click();
  }, [grid, gridSize]);

  const importJSON = useCallback((g: Grid) => {
    setGrid(g);
    setGridSize(g.length);
  }, []);

  // keyboard: press R to randomize, C to clear
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "INPUT") return;
      if (e.key.toLowerCase() === "r") randomize();
      if (e.key.toLowerCase() === "c") reset();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [randomize, reset]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-2xl font-bold">Heatmap — Interactive Data-Viz</h1>
            <div className="text-sm text-gray-600">Click: increase • Hover: micro-increase • Double-click: reset cell</div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow">
            <HeatmapGrid
              grid={grid}
              maxValue={maxValue}
              setGrid={setGrid}
              increaseStep={increaseStep}
              hoverStep={hoverStep}
              animate={animate}
            />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <Legend maxValue={maxValue} />
            <div className="text-xs text-gray-500">Press <kbd className="px-1 py-0.5 bg-slate-200 rounded">R</kbd> to randomize, <kbd className="px-1 py-0.5 bg-slate-200 rounded">C</kbd> to clear</div>
          </div>
        </div>

        <aside>
          <ControlsPanel
            gridSize={gridSize}
            maxValue={maxValue}
            setGridSize={setGridSize}
            setMaxValue={setMaxValue}
            randomize={randomize}
            reset={reset}
            exportJSON={exportJSON}
            importJSON={importJSON}
            animate={animate}
            setAnimate={setAnimate}
          />
          <div className="mt-4 text-xs text-gray-600 bg-white p-3 rounded shadow-sm">
            <strong>Tip:</strong> Double-click a cell to reset it. Use the Import button to load saved JSON heatmaps.
          </div>
        </aside>
      </div>
    </div>
  );
}
