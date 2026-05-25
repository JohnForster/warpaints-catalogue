import { SETS, setMembership, gmNames } from '../../data/sets';
import styles from './Tooltip.module.css';

interface Props {
  name: string;
  x: number;
  y: number;
  visible: boolean;
  customSelected: Set<string>;
  selectModeOn: boolean;
}

export function Tooltip({ name, x, y, visible, customSelected, selectModeOn }: Props) {
  const inSets = SETS.filter(s => setMembership[s.id]?.has(name));
  const isCustom = customSelected.has(name);

  const lines: string[] = [];
  if (isCustom) lines.push('Custom selection ✓');
  inSets.forEach(s => {
    const gmMap = gmNames[s.id];
    const gmAlias = gmMap?.[name];
    lines.push(gmAlias && gmAlias !== name ? `${s.label} (as "${gmAlias}")` : s.label);
  });

  const modeHint = selectModeOn ? ` · click to ${isCustom ? 'deselect' : 'select'}` : '';
  const setsText = (lines.length > 0 ? lines.join(' · ') : 'Not in any set') + modeHint;

  return (
    <div
      class={styles.tooltip}
      style={{
        display: visible ? 'block' : 'none',
        left: `${x + 12}px`,
        top: `${y - 8}px`,
      }}
    >
      <div class={styles.tooltipName}>{name}</div>
      <div class={styles.tooltipSets}>{setsText}</div>
    </div>
  );
}
