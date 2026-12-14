// TEMPORARY: static port, replaced by a data-bound page.
import { LiveView } from './LiveView';
import { useScreen } from '../../state/useScreen';

export default function LivePage() {
  const [screen, nav] = useScreen();
  return <LiveView screen={screen} nav={nav} />;
}
