import { useState, useCallback } from 'preact/hooks';
import { SETS } from './data/sets';
import { Toolbar } from './components/Toolbar';
import { HexGrid } from './components/HexGrid';
import { Tooltip } from './components/Tooltip';
import { useOwnedPaints } from './hooks/useOwnedPaints';
import styles from './App.module.css';

const initialToggles = Object.fromEntries(SETS.map(s => [s.id, false]));

interface TooltipState {
  visible: boolean;
  name: string;
  x: number;
  y: number;
}

export function App() {
  const [activeToggles, setActiveToggles] = useState<Record<string, boolean>>(initialToggles);
  const [customSelected, setCustomSelected] = useOwnedPaints();
  const [selectModeOn, setSelectModeOn] = useState(false);
  const [tooltip, setTooltip] = useState<TooltipState>({ visible: false, name: '', x: 0, y: 0 });

  const handleToggle = useCallback((id: string, value: boolean) => {
    setActiveToggles(prev => ({ ...prev, [id]: value }));
  }, []);

  const handleCellClick = useCallback((name: string) => {
    if (!selectModeOn) return;
    setCustomSelected(prev => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  }, [selectModeOn]);

  const handleCellHover = useCallback(({ name, x, y }: { name: string; x: number; y: number }) => {
    setTooltip({ visible: true, name, x, y });
  }, []);

  const handleCellLeave = useCallback(() => {
    setTooltip(prev => ({ ...prev, visible: false }));
  }, []);

  const handleClear = useCallback(() => {
    setCustomSelected(new Set());
  }, []);

  return (
    <div class={styles.app}>
      <h2 class={styles.srOnly}>
        Army Painter Warpaints Fanatic interactive colour chart with set membership and custom selection highlighting
      </h2>
      <Toolbar
        sets={SETS}
        activeToggles={activeToggles}
        selectModeOn={selectModeOn}
        customCount={customSelected.size}
        onToggle={handleToggle}
        onSelectModeChange={setSelectModeOn}
        onClear={handleClear}
      />
      <HexGrid
        activeToggles={activeToggles}
        customSelected={customSelected}
        selectModeOn={selectModeOn}
        onCellClick={handleCellClick}
        onCellHover={handleCellHover}
        onCellLeave={handleCellLeave}
      />
      <Tooltip
        name={tooltip.name}
        x={tooltip.x}
        y={tooltip.y}
        visible={tooltip.visible}
        customSelected={customSelected}
        selectModeOn={selectModeOn}
      />
    </div>
  );
}
