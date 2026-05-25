import type { PaintSet } from '../../data/sets';
import styles from './Toolbar.module.css';

interface Props {
  sets: PaintSet[];
  activeToggles: Record<string, boolean>;
  selectModeOn: boolean;
  customCount: number;
  onToggle: (id: string, value: boolean) => void;
  onSelectModeChange: (value: boolean) => void;
  onClear: () => void;
}

export function Toolbar({ sets, activeToggles, selectModeOn, customCount, onToggle, onSelectModeChange, onClear }: Props) {
  const warpaintSets = sets.filter(s => s.group === 'warpaint');
  const gmSets = sets.filter(s => s.group === 'gm');

  return (
    <div class={styles.toolbar}>
      <div class={styles.toolbarTitle}>Highlight by set — click to toggle</div>

      <div class={styles.toolbarRow}>
        {warpaintSets.map(set => (
          <SetToggle
            key={set.id}
            set={set}
            checked={activeToggles[set.id]}
            onChange={v => onToggle(set.id, v)}
          />
        ))}
      </div>

      <div class={styles.toolbarSection}>
        <div class={styles.toolbarSectionLabel}>
          GameMaster sets (fantasy paint names → Fanatic equivalents)
        </div>
        <div class={styles.toolbarRow}>
          {gmSets.map(set => (
            <SetToggle
              key={set.id}
              set={set}
              checked={activeToggles[set.id]}
              onChange={v => onToggle(set.id, v)}
            />
          ))}
        </div>
      </div>

      <div class={styles.customControls}>
        <div class={styles.customLabel}>Custom selection</div>
        <label class={styles.customToggle} title="Enable click-to-select mode">
          <input
            type="checkbox"
            checked={selectModeOn}
            onChange={(e) => onSelectModeChange((e.target as HTMLInputElement).checked)}
          />
          <div class={`${styles.customActiveSwatch} ${selectModeOn ? styles.customActiveSwatchOn : ''}`} />
          <span>{selectModeOn ? 'Selecting (click paints)' : 'Click paints to select'}</span>
        </label>
        {customCount > 0 && (
          <span class={styles.customCount}>{customCount} selected</span>
        )}
        <button class={styles.clearBtn} onClick={onClear}>Clear</button>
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
        class={`${styles.swatch} ${checked ? styles.swatchActive : ''}`}
        style={{ background: set.color, borderColor: set.border }}
      />
      <span class={styles.setLabel}>{set.label}</span>
      <span class={styles.setCount}>({set.count})</span>
    </label>
  );
}
