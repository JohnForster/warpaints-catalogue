import type { PaintSet } from "../../data/sets";
import type { SelectMode } from "../../types";
import styles from "./Toolbar.module.css";

interface Props {
	sets: PaintSet[];
	activeToggles: Record<string, boolean>;
	selectMode: SelectMode;
	ownedCount: number;
	wantedCount: number;
	panelOpen: boolean;
	onToggle: (id: string, value: boolean) => void;
	onSelectModeChange: (mode: SelectMode) => void;
	onTogglePanel: () => void;
	onClear: () => void;
}

export function Toolbar({
	sets,
	activeToggles,
	selectMode,
	ownedCount,
	wantedCount,
	panelOpen,
	onToggle,
	onSelectModeChange,
	onTogglePanel,
	onClear,
}: Props) {
	const warpaintSets = sets.filter((s) => s.group === "warpaint");
	const gmSets = sets.filter((s) => s.group === "gm");

	const toggle = (mode: SelectMode) =>
		onSelectModeChange(selectMode === mode ? "off" : mode);

	const hasAny = ownedCount > 0 || wantedCount > 0;

	return (
		<div class={styles.toolbar}>
			<div class={styles.toolbarTitle}>Highlight by set — click to toggle</div>

			<div class={styles.toolbarRow}>
				{warpaintSets.map((set) => (
					<SetToggle
						key={set.id}
						set={set}
						checked={activeToggles[set.id]}
						onChange={(v) => onToggle(set.id, v)}
					/>
				))}
			</div>

			<div class={styles.toolbarSection}>
				<div class={styles.toolbarSectionLabel}>
					GameMaster sets (fantasy paint names → Fanatic equivalents)
				</div>
				<div class={styles.toolbarRow}>
					{gmSets.map((set) => (
						<SetToggle
							key={set.id}
							set={set}
							checked={activeToggles[set.id]}
							onChange={(v) => onToggle(set.id, v)}
						/>
					))}
				</div>
			</div>

			<div class={styles.customControls}>
				<span class={styles.customLabel}>Selection</span>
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
					<span class={styles.customCount}>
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
		</div>
	);
}

interface SetToggleProps {
	set: PaintSet;
	checked: boolean;
	onChange: (value: boolean) => void;
}

function SetToggle({ set, checked, onChange }: SetToggleProps) {
	return (
		<label class={styles.setToggle}>
			<input
				type="checkbox"
				checked={checked}
				onChange={(e) => onChange((e.target as HTMLInputElement).checked)}
			/>
			<div
				class={`${styles.swatch} ${checked ? styles.swatchActive : ""}`}
				style={{ background: set.color, borderColor: set.border }}
			/>
			<span class={styles.setLabel}>{set.label}</span>
			<span class={styles.setCount}>({set.count})</span>
		</label>
	);
}
