// TEMPORARY: static port, replaced by a data-bound page.
import { QuizzesView } from './QuizzesView';
import { useScreen } from '../../state/useScreen';

export default function QuizzesPage() {
  const [screen, nav] = useScreen();
  return <QuizzesView screen={screen} nav={nav} />;
}
