import React from "react";
import { valueToColor } from "./utils";

type Props = {
  maxValue: number;
  steps?: number;
};

const Legend: React.FC<Props> = ({ maxValue, steps = 5 }) => {
  const values = Array.from({ length: steps }, (_, i) => Math.round((i * maxValue) / (steps - 1)));
  return (
    <div className="flex items-center gap-2 text-sm">
      {values.map((v) => (
        <div key={v} className="flex flex-col items-center">
          <div
            style={{
              width: 36,
              height: 18,
              background: valueToColor(v, maxValue),
              borderRadius: 6,
              border: "1px solid rgba(0,0,0,0.06)"
            }}
            className="heat-transition"
          />
          <div className="mt-1 text-xs text-gray-600">{v}</div>
        </div>
      ))}
    </div>
  );
};

export default Legend;
