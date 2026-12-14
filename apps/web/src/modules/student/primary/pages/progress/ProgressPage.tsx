// TEMPORARY: static port, replaced by a data-bound page.
import { ProgressView } from './ProgressView';
import { useScreen } from '../../state/useScreen';

export default function ProgressPage() {
  const [screen, nav] = useScreen();
  return <ProgressView screen={screen} nav={nav} />;
}
