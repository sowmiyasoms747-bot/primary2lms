import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { P } from './paths';

/**
 * Temporary bridge for ported markup that still navigates by the demo's view names.
 * Each page drops this once its links are bound to API ids.
 */
const LEGACY: Record<string, string> = {
  home: P.home,
  learning: P.learning,
  'chapter-list': P.subject('maths'),
  journey: P.chapter('maths', 'addition'),
  theory: P.lesson('addition-1', 'theory'),
  video: P.lesson('addition-1', 'video'),
  game: P.lesson('addition-1', 'game'),
  challenge: P.lesson('addition-1', 'challenge'),
  quizzes: P.quizzes,
  assignments: P.assignments,
  live: P.live,
  progress: P.progress,
  achievements: P.achievements,
  'ask-lumi': P.askLumi,
};

export function useLegacyGo() {
  const navigate = useNavigate();
  return useCallback((view: string) => navigate(LEGACY[view] ?? P.home), [navigate]);
}
