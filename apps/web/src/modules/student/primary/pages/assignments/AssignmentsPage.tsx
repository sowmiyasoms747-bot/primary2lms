// TEMPORARY: static port, replaced by a data-bound page.
import { AssignmentsView } from './AssignmentsView';
import { useScreen } from '../../state/useScreen';

export default function AssignmentsPage() {
  const [screen, nav] = useScreen();
  return <AssignmentsView screen={screen} nav={nav} />;
}
