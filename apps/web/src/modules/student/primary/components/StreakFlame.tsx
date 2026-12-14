import { img } from '../assets';

/**
 * Streak badge. The demo's flame art has "5 Days" painted in, so a soft flame-coloured patch covers the
 * painted text and the live count is drawn on top in the same lettering.
 */
export function StreakFlame({ days }: { days: number }) {
  return (
    <div className="als-streak-flame" role="img" aria-label={`${days} day streak`}>
      <img src={img('icons/streak-flame-5days.webp')} alt="" className="streak-badge-img" />
      <span className="als-streak-cover" aria-hidden="true" />
      <span className="als-streak-num" aria-hidden="true">
        {days}
        <small>{days === 1 ? 'Day' : 'Days'}</small>
      </span>
    </div>
  );
}
