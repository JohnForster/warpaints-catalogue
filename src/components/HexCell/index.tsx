import { memo } from "preact/compat";
import type { Paint } from "../../data/paints";
import type { PaintSet } from "../../data/sets";
import { getTextColor } from "../../utils/color";
import { hexPoints } from "../../utils/hex";
import styles from "./HexCell.module.css";

const CELL_SIZE = 70;
const CX = CELL_SIZE / 2;
const CY = CELL_SIZE / 2;

interface Props {
  paint: Paint;
  activeSets: PaintSet[];
  isCustomSelected: boolean;
  selectModeOn: boolean;
  onClick: () => void;
  onMouseEnter: (e: MouseEvent) => void;
  onMouseLeave: () => void;
  onMouseMove: (e: MouseEvent) => void;
}

export const HexCell = memo(function HexCell({
  paint,
  activeSets,
  isCustomSelected,
  selectModeOn,
  onClick,
  onMouseEnter,
  onMouseLeave,
  onMouseMove,
}: Props) {
  const textColor = getTextColor(paint.hex);

  return (
    <div class={styles.hexCell}>
      <button
        class={`${styles.hexBtn} ${selectModeOn ? styles.hexBtnSelect : ""}`}
        style={{ background: paint.hex }}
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
          {isCustomSelected && (
            <path
              d={hexPoints(CX - 1.5 - activeSets.length * 3, CX, CY)}
              fill="none"
              stroke="#ffff44"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
          )}
        </svg>
      </div>
    </div>
  );
});
