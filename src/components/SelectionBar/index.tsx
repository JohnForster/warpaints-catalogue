import type { SelectMode } from "../../types";
import styles from "./SelectionBar.module.css";

interface Props {
	selectMode: SelectMode;
	ownedCount: number;
	wantedCount: number;
	panelOpen: boolean;
	onSelectModeChange: (mode: SelectMode) => void;
	onTogglePanel: () => void;
	onClear: () => void;
}

export function SelectionBar({
	selectMode,
	ownedCount,
	wantedCount,
	panelOpen,
	onSelectModeChange,
	onTogglePanel,
	onClear,
}: Props) {
	const toggle = (mode: SelectMode) =>
		onSelectModeChange(selectMode === mode ? "off" : mode);

	const hasAny = ownedCount > 0 || wantedCount > 0;

	return (
		<div class={styles.bar}>
			<span class={styles.label}>Selection</span>
			<button
				class={`${styles.modeBtn} ${selectMode === "owned" ? styles.modeBtnOwned : ""}`}
				onClick={() => toggle("owned")}
			>
				Mark owned
			</button>
			<button
				class={`${styles.modeBtn} ${selectMode === "wanted" ? styles.modeBtnWanted : ""}`}
				onClick={() => toggle("wanted")}
			>
				Mark wanted
			</button>
			{hasAny && (
				<span class={styles.count}>
					{ownedCount > 0 ? `${ownedCount} owned` : ""}
					{ownedCount > 0 && wantedCount > 0 ? " · " : ""}
					{wantedCount > 0 ? `${wantedCount} wanted` : ""}
				</span>
			)}
			{hasAny && (
				<button class={styles.clearBtn} onClick={onClear}>
					Clear all
				</button>
			)}
			<button
				class={`${styles.panelBtn} ${panelOpen ? styles.panelBtnOpen : ""}`}
				onClick={onTogglePanel}
				title={panelOpen ? "Close paint list" : "Open paint list"}
			>
				{panelOpen ? "✕" : "≡"}
			</button>
		</div>
	);
}
