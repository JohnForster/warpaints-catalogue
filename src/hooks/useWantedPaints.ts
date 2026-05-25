import { useState, useEffect } from "preact/hooks";

const STORAGE_KEY = "warpaints-wanted";

export function useWantedPaints() {
	const [wanted, setWanted] = useState<Set<string>>(() => {
		try {
			const saved = localStorage.getItem(STORAGE_KEY);
			if (saved) return new Set(JSON.parse(saved) as string[]);
		} catch {
			/* ignore */
		}
		return new Set();
	});

	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify([...wanted]));
	}, [wanted]);

	return [wanted, setWanted] as const;
}
