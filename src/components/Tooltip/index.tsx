import type { SelectMode } from "../../types";
import { SETS, setMembership, gmNames } from "../../data/sets";
import styles from "./Tooltip.module.css";

interface Props {
	name: string;
	x: number;
	y: number;
	visible: boolean;
	ownedPaints: Set<string>;
	wantedPaints: Set<string>;
	selectMode: SelectMode;
}

export function Tooltip({
	name,
	x,
	y,
	visible,
	ownedPaints,
	wantedPaints,
	selectMode,
}: Props) {
	const inSets = SETS.filter((s) => setMembership[s.id]?.has(name));
	const isOwned = ownedPaints.has(name);
	const isWanted = wantedPaints.has(name);

	const lines: string[] = [];
	if (isOwned) lines.push("Owned ✓");
	if (isWanted) lines.push("Wanted ★");
	inSets.forEach((s) => {
		const gmMap = gmNames[s.id];
		const gmAlias = gmMap?.[name];
		lines.push(
			gmAlias && gmAlias !== name ? `${s.label} (as "${gmAlias}")` : s.label,
		);
	});

	const modeHint =
		selectMode === "owned"
			? ` · click to ${isOwned ? "unmark" : "mark owned"}`
			: selectMode === "wanted"
				? ` · click to ${isWanted ? "unmark" : "mark wanted"}`
				: "";
	const setsText =
		(lines.length > 0 ? lines.join(" · ") : "Not in any set") + modeHint;

	return (
		<div
			class={styles.tooltip}
			style={{
				display: visible ? "block" : "none",
				left: `${x + 12}px`,
				top: `${y - 8}px`,
			}}
		>
			<div class={styles.tooltipName}>{name}</div>
			<div class={styles.tooltipSets}>{setsText}</div>
		</div>
	);
}
