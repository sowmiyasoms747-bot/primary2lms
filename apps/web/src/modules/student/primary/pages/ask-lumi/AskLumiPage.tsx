// TEMPORARY: static port, replaced by a data-bound page.
import { AskLumiView } from './AskLumiView';
import { useScreen } from '../../state/useScreen';

export default function AskLumiPage() {
  const [screen, nav] = useScreen();
  return <AskLumiView screen={screen} nav={nav} />;
}
