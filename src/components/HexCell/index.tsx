import { memo } from "preact/compat";
import type { Paint } from "../../data/paints";
import type { PaintSet } from "../../data/sets";
import { getTextColor } from "../../utils/color";
import { hexPoints } from "../../utils/hex";
import styles from "./HexCell.module.css";

function blendToward(hex: string, target: number, amount: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const mix = (ch: number) =>
    Math.round(ch + (target - ch) * amount)
      .toString(16)
      .padStart(2, "0");
  return `#${mix(r)}${mix(g)}${mix(b)}`;
}

function paintStyle(paint: Paint): Record<string, string> {
  const { hex, kind } = paint;
  if (kind === "effects") {
    return {
      backgroundImage: [
        "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.2) 1.5px, transparent 1.5px)",
        "radial-gradient(circle at 75% 75%, rgba(0,0,0,0.15) 1.5px, transparent 1.5px)",
        "radial-gradient(circle at 75% 25%, rgba(255,255,255,0.12) 1px, transparent 1px)",
      ].join(", "),
      backgroundSize: "7px 7px, 7px 7px, 5px 5px",
      backgroundColor: hex,
    };
  }
  if (kind === "glow") {
    const light = blendToward(hex, 255, 0.7);
    const dark = blendToward(hex, 0, 0.25);
    return {
      background: `radial-gradient(circle at 40% 35%, ${light}, ${hex} 55%, ${dark})`,
    };
  }
  if (kind === "metallic") {
    const light = blendToward(hex, 255, 0.55);
    const mid = blendToward(hex, 255, 0.25);
    const dark = blendToward(hex, 0, 0.25);
    return {
      background: `repeating-linear-gradient(30deg, ${light} 0px, ${mid} 6px, ${dark} 12px, ${mid} 18px, ${light} 24px)`,
    };
  }
  if (kind === "tone") {
    const light = blendToward(hex, 255, 0.35);
    return { background: `linear-gradient(to bottom, ${light}, ${hex})` };
  }
  return { background: hex };
}

const CELL_SIZE = 70;
const CX = CELL_SIZE / 2;
const CY = CELL_SIZE / 2;

interface Props {
  paint: Paint;
  activeSets: PaintSet[];
  isOwned: boolean;
  isWanted: boolean;
  selectActive: boolean;
  onClick: () => void;
  onMouseEnter: (e: MouseEvent) => void;
  onMouseLeave: () => void;
  onMouseMove: (e: MouseEvent) => void;
}

export const HexCell = memo(function HexCell({
  paint,
  activeSets,
  isOwned,
  isWanted,
  selectActive,
  onClick,
  onMouseEnter,
  onMouseLeave,
  onMouseMove,
}: Props) {
  const textColor = getTextColor(paint.hex);
  const ringOffset = CX - 1.5 - activeSets.length * 3;

  return (
    <div class={styles.hexCell}>
      <button
        class={`${styles.hexBtn} ${selectActive ? styles.hexBtnSelect : ""}`}
        style={paintStyle(paint)}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onMouseMove={onMouseMove}
      >
        <span class={styles.hexText} style={{ color: textColor }}>
          {paint.name}
        </span>
      </button>
      <div class={styles.hexRing}>
        <svg
          viewBox={`0 0 ${CELL_SIZE} ${CELL_SIZE}`}
          xmlns="http://www.w3.org/2000/svg"
          style="pointer-events:none"
        >
          {activeSets.map((set, i) => (
            <path
              key={set.id}
              d={hexPoints(CX - 1.5 - i * 3, CX, CY)}
              fill="none"
              stroke={set.border}
              strokeWidth="2"
            />
          ))}
          {isOwned && (
            <path
              d={hexPoints(ringOffset, CX, CY)}
              fill="none"
              stroke="#27ae60"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
          )}
          {isWanted && (
            <path
              d={hexPoints(ringOffset, CX, CY)}
              fill="none"
              stroke="#2980b9"
              strokeWidth="2"
              strokeDasharray="2 4"
            />
          )}
        </svg>
      </div>
    </div>
  );
});
