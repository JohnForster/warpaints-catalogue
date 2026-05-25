import { useMemo } from "preact/hooks";
import { ROWS } from "../../data/paints";
import { SETS, setMembership } from "../../data/sets";
import { HexCell } from "../HexCell";
import styles from "./HexGrid.module.css";

interface TooltipTarget {
	name: string;
	x: number;
	y: number;
}

interface Props {
	activeToggles: Record<string, boolean>;
	ownedPaints: Set<string>;
	wantedPaints: Set<string>;
	selectActive: boolean;
	onCellClick: (name: string) => void;
	onCellHover: (target: TooltipTarget) => void;
	onCellLeave: () => void;
}

export function HexGrid({
	activeToggles,
	ownedPaints,
	wantedPaints,
	selectActive,
	onCellClick,
	onCellHover,
	onCellLeave,
}: Props) {
	const activeSetsFor = useMemo(() => {
		return (name: string) =>
			SETS.filter((s) => activeToggles[s.id] && setMembership[s.id]?.has(name));
	}, [activeToggles]);

	return (
		<div class={styles.chartWrap}>
			<div class={styles.hexGrid}>
				{ROWS.map((row, rowIdx) => (
					<div
						key={rowIdx}
						class={`${styles.hexRow} ${row.offset ? styles.hexRowOffset : ""}`}
					>
						{row.cells.map((paint) => (
							<HexCell
								key={paint.name}
								paint={paint}
								activeSets={activeSetsFor(paint.name)}
								isOwned={ownedPaints.has(paint.name)}
								isWanted={wantedPaints.has(paint.name)}
								selectActive={selectActive}
								onClick={() => onCellClick(paint.name)}
								onMouseEnter={(e) =>
									onCellHover({ name: paint.name, x: e.clientX, y: e.clientY })
								}
								onMouseLeave={onCellLeave}
								onMouseMove={(e) =>
									onCellHover({ name: paint.name, x: e.clientX, y: e.clientY })
								}
							/>
						))}
					</div>
				))}
			</div>
		</div>
	);
}
