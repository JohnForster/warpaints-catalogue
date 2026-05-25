import { useState, useCallback } from "preact/hooks";
import type { SelectMode } from "./types";
import { SETS } from "./data/sets";
import { Toolbar } from "./components/Toolbar";
import { SelectionBar } from "./components/SelectionBar";
import { HexGrid } from "./components/HexGrid";
import { PaintPanel } from "./components/PaintPanel";
import { Tooltip } from "./components/Tooltip";
import { useOwnedPaints } from "./hooks/useOwnedPaints";
import { useWantedPaints } from "./hooks/useWantedPaints";
import styles from "./App.module.css";

const initialToggles = Object.fromEntries(SETS.map((s) => [s.id, false]));

interface TooltipState {
	visible: boolean;
	name: string;
	x: number;
	y: number;
}

export function App() {
	const [activeToggles, setActiveToggles] =
		useState<Record<string, boolean>>(initialToggles);
	const [ownedPaints, setOwnedPaints] = useOwnedPaints();
	const [wantedPaints, setWantedPaints] = useWantedPaints();
	const [selectMode, setSelectMode] = useState<SelectMode>("off");
	const [panelOpen, setPanelOpen] = useState(true);
	const [tooltip, setTooltip] = useState<TooltipState>({
		visible: false,
		name: "",
		x: 0,
		y: 0,
	});

	const handleToggle = (id: string, value: boolean) => {
		setActiveToggles((prev) => ({ ...prev, [id]: value }));
	};

	const handleCellClick = useCallback(
		(name: string) => {
			if (selectMode === "owned") {
				setOwnedPaints((prev) => {
					const next = new Set(prev);
					if (next.has(name)) next.delete(name);
					else next.add(name);
					return next;
				});
				setWantedPaints((prev) => {
					if (!prev.has(name)) return prev;
					const next = new Set(prev);
					next.delete(name);
					return next;
				});
			} else if (selectMode === "wanted") {
				setWantedPaints((prev) => {
					const next = new Set(prev);
					if (next.has(name)) next.delete(name);
					else next.add(name);
					return next;
				});
				setOwnedPaints((prev) => {
					if (!prev.has(name)) return prev;
					const next = new Set(prev);
					next.delete(name);
					return next;
				});
			}
		},
		[selectMode],
	);

	const handleCellHover = useCallback(
		({ name, x, y }: { name: string; x: number; y: number }) => {
			setTooltip({ visible: true, name, x, y });
		},
		[],
	);

	const handleCellLeave = useCallback(() => {
		setTooltip((prev) => ({ ...prev, visible: false }));
	}, []);

	const handleClear = () => {
		setOwnedPaints(new Set());
		setWantedPaints(new Set());
	};

	const handleRemoveOwned = (name: string) => {
		setOwnedPaints((prev) => {
			const next = new Set(prev);
			next.delete(name);
			return next;
		});
	};

	const handleRemoveWanted = (name: string) => {
		setWantedPaints((prev) => {
			const next = new Set(prev);
			next.delete(name);
			return next;
		});
	};

	const handleMoveWantedToOwned = (name: string) => {
		setOwnedPaints((prev) => new Set([...prev, name]));
		setWantedPaints((prev) => {
			const next = new Set(prev);
			next.delete(name);
			return next;
		});
	};

	return (
		<div class={styles.app}>
			<h2 class={styles.srOnly}>
				Army Painter Warpaints Fanatic interactive colour chart with set
				membership and custom selection highlighting
			</h2>
			<Toolbar
				sets={SETS}
				activeToggles={activeToggles}
				onToggle={handleToggle}
			/>
			<SelectionBar
				selectMode={selectMode}
				ownedCount={ownedPaints.size}
				wantedCount={wantedPaints.size}
				panelOpen={panelOpen}
				onSelectModeChange={setSelectMode}
				onTogglePanel={() => setPanelOpen((o) => !o)}
				onClear={handleClear}
			/>
			<div class={`${styles.body} ${panelOpen ? styles.bodyPanelOpen : ""}`}>
				<HexGrid
					activeToggles={activeToggles}
					ownedPaints={ownedPaints}
					wantedPaints={wantedPaints}
					selectActive={selectMode !== "off"}
					onCellClick={handleCellClick}
					onCellHover={handleCellHover}
					onCellLeave={handleCellLeave}
				/>
				<PaintPanel
					open={panelOpen}
					ownedPaints={ownedPaints}
					wantedPaints={wantedPaints}
					onRemoveOwned={handleRemoveOwned}
					onRemoveWanted={handleRemoveWanted}
					onMoveWantedToOwned={handleMoveWantedToOwned}
				/>
			</div>
			<Tooltip
				name={tooltip.name}
				x={tooltip.x}
				y={tooltip.y}
				visible={tooltip.visible}
				ownedPaints={ownedPaints}
				wantedPaints={wantedPaints}
				selectMode={selectMode}
			/>
		</div>
	);
}
