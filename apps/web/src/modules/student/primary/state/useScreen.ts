import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

/** Sub-screen of a multi-screen view, kept in ?screen= so Back works and screens are linkable. */
export function useScreen(fallback = 1): [number, (n: number) => void] {
  const [params, setParams] = useSearchParams();
  const n = Number(params.get('screen'));
  const screen = Number.isInteger(n) && n > 0 ? n : fallback;
  const nav = useCallback(
    (next: number) =>
      setParams((p) => {
        const q = new URLSearchParams(p);
        if (next === fallback) q.delete('screen');
        else q.set('screen', String(next));
        return q;
      }),
    [setParams, fallback],
  );
  return [screen, nav];
}
