import React, { memo } from "react";
import { valueToColor } from "./utils";

type Props = {
  row: number;
  col: number;
  value: number;
  maxValue: number;
  onClickCell: (r: number, c: number) => void;
  onHoverCell: (r: number, c: number) => void;
  onDoubleClick: (r: number, c: number) => void;
  sizePx: number;
};

const HeatmapCell: React.FC<Props> = ({
  row,
  col,
  value,
  maxValue,
  onClickCell,
  onHoverCell,
  onDoubleClick,
  sizePx
}) => {
  const bg = valueToColor(value, maxValue);
  const fontSize = Math.max(10, Math.floor(sizePx / 4));
  return (
    <button
      aria-label={`cell-${row}-${col}`}
      title={`${value}`}
      onClick={() => onClickCell(row, col)}
      onMouseEnter={() => onHoverCell(row, col)}
      onDoubleClick={() => onDoubleClick(row, col)}
      className="heat-transition focus:outline-none"
      style={{
        background: bg,
        width: sizePx,
        height: sizePx,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 6,
        transform: `scale(${1 + value / (maxValue * 60)})`
      }}
    >
      <span style={{ fontSize, color: "rgba(0,0,0,0.6)", fontWeight: 600 }}>
        {value > 0 ? value : ""}
      </span>
    </button>
  );
};

export default memo(HeatmapCell);
