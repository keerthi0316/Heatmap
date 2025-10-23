import React, { useCallback, useMemo } from "react";
import HeatmapCell from "./HeatmapCell";
import { cloneGrid } from "./utils";
import type { Grid } from "../types";

type Props = {
  grid: Grid;
  maxValue: number;
  setGrid: (g: Grid) => void;
  increaseStep: number;
  hoverStep: number;
  animate: boolean;
};

const HeatmapGrid: React.FC<Props> = ({ grid, maxValue, setGrid, increaseStep, hoverStep, animate }) => {
  const n = grid.length;
  const sizePx = Math.max(28, Math.floor(480 / Math.max(8, n)));

  const onClickCell = useCallback(
    (r: number, c: number) => {
      const next = cloneGrid(grid);
      next[r][c] = Math.min(maxValue, Math.round(next[r][c] + increaseStep));
      setGrid(next);
    },
    [grid, increaseStep, maxValue, setGrid]
  );

  const onHoverCell = useCallback(
    (r: number, c: number) => {
      // small hover increment
      const next = cloneGrid(grid);
      const nv = Math.min(maxValue, Math.round(next[r][c] + hoverStep));
      if (nv !== next[r][c]) {
        next[r][c] = nv;
        setGrid(next);
      }
    },
    [grid, hoverStep, maxValue, setGrid]
  );

  const onDoubleClick = useCallback(
    (r: number, c: number) => {
      const next = cloneGrid(grid);
      next[r][c] = 0;
      setGrid(next);
    },
    [grid, setGrid]
  );

  // row and cell components
  const rows = useMemo(
    () =>
      grid.map((row, r) => (
        <div key={r} className="flex gap-1">
          {row.map((value, c) => (
            <HeatmapCell
              key={`${r}-${c}`}
              row={r}
              col={c}
              value={value}
              maxValue={maxValue}
              onClickCell={onClickCell}
              onHoverCell={onHoverCell}
              onDoubleClick={onDoubleClick}
              sizePx={sizePx}
            />
          ))}
        </div>
      )),
    [grid, maxValue, onClickCell, onHoverCell, onDoubleClick, sizePx]
  );

  return (
    <div
      className={`p-4 rounded-lg ${animate ? "transition-all duration-300" : ""}`}
      style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.5), rgba(255,255,255,0.12))" }}
    >
      <div className="flex flex-col items-center gap-1">{rows}</div>
    </div>
  );
};

export default HeatmapGrid;
