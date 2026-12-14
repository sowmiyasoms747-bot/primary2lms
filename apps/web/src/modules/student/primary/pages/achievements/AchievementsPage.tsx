// TEMPORARY: static port, replaced by a data-bound page.
import { AchievementsView } from './AchievementsView';
import { useScreen } from '../../state/useScreen';

export default function AchievementsPage() {
  const [screen, nav] = useScreen();
  return <AchievementsView screen={screen} nav={nav} />;
}
