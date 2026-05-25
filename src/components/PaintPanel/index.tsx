import { useMemo } from "preact/hooks";
import { ROWS } from "../../data/paints";
import styles from "./PaintPanel.module.css";

const PAINT_HEX = Object.fromEntries(
	ROWS.flatMap((r) => r.cells.map((p) => [p.name, p.hex])),
);

const GRID_ORDER = ROWS.flatMap((r) => r.cells.map((p) => p.name));

interface Props {
	open: boolean;
	ownedPaints: Set<string>;
	wantedPaints: Set<string>;
	onRemoveOwned: (name: string) => void;
	onRemoveWanted: (name: string) => void;
	onMoveWantedToOwned: (name: string) => void;
}

export function PaintPanel({
	open,
	ownedPaints,
	wantedPaints,
	onRemoveOwned,
	onRemoveWanted,
	onMoveWantedToOwned,
}: Props) {
	const ownedList = useMemo(
		() => GRID_ORDER.filter((n) => ownedPaints.has(n)),
		[ownedPaints],
	);
	const wantedList = useMemo(
		() => GRID_ORDER.filter((n) => wantedPaints.has(n)),
		[wantedPaints],
	);

	return (
		<div class={`${styles.panel} ${open ? styles.panelOpen : ""}`}>
			<div class={styles.inner}>
				<Section
					title="Owned"
					count={ownedList.length}
					items={ownedList}
					accentColor="#c0392b"
					onRemove={onRemoveOwned}
				/>
				<Section
					title="Wanted"
					count={wantedList.length}
					items={wantedList}
					accentColor="#e67e22"
					onRemove={onRemoveWanted}
					onMoveToOwned={onMoveWantedToOwned}
				/>
			</div>
		</div>
	);
}

interface SectionProps {
	title: string;
	count: number;
	items: string[];
	accentColor: string;
	onRemove: (name: string) => void;
	onMoveToOwned?: (name: string) => void;
}

function Section({
	title,
	count,
	items,
	accentColor,
	onRemove,
	onMoveToOwned,
}: SectionProps) {
	return (
		<div class={styles.section}>
			<div
				class={styles.sectionHeader}
				style={{ borderLeftColor: accentColor }}
			>
				{title} <span class={styles.sectionCount}>({count})</span>
			</div>
			{items.length === 0 ? (
				<div class={styles.empty}>None yet</div>
			) : (
				<ul class={styles.list}>
					{items.map((name) => (
						<li key={name} class={styles.item}>
							<span
								class={styles.swatch}
								style={{ background: PAINT_HEX[name] }}
							/>
							<span class={styles.itemName}>{name}</span>
							{onMoveToOwned && (
								<button
									class={styles.moveBtn}
									onClick={() => onMoveToOwned(name)}
									title={`Mark ${name} as owned`}
								>
									✓
								</button>
							)}
							<button
								class={styles.removeBtn}
								onClick={() => onRemove(name)}
								title={`Remove ${name}`}
							>
								×
							</button>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
