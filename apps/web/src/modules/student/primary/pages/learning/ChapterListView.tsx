import { img } from '../../assets';

// Markup ported from the original demo (index.html) by scripts/html-to-jsx.mjs.
export function ChapterListView({ go }: { go: (view: string) => void }) {
  return (
    <section className="app-view active" id="view-chapter-list">
      {/* Breadcrumbs Navigation */}
      <div className="breadcrumbs-bar syllabus-breadcrumbs">
        <a href="#learning" className="breadcrumb-link" data-route="learning-subjects" onClick={() => go("learning-subjects")}>My Learning</a>
        {' '}
        <span className="bc-sep">{">"}</span>
        {' '}
        <span className="bc-curr">Maths</span>
      </div>
      {/* Syllabus Header Bar: Dropdown Pill & Progress Bar */}
      <div className="syllabus-header-bar">
        <div className="chapter-overall-progress">
          <span className="progress-lbl">Overall Progress:</span>
          {' '}
          <span className="progress-pct">80%</span>
          <div className="chapter-progress-track">
            <div className="chapter-progress-fill" style={{ width: "80%" }}></div>
          </div>
        </div>
      </div>
      {/* Center Hanging Wooden Ladder Signboard (Matching Reference Image 3) */}
      <div className="wooden-ladder-signboard-wrapper">
        {/* Left and Right Vertical Hanging Ropes */}
        <div className="ladder-hanging-rope ladder-rope-left"></div>
        <div className="ladder-hanging-rope ladder-rope-right"></div>
        <div className="wooden-ladder-planks-stack">
          {/* Plank 1: Numbers and Place Value (Completed) */}
          <div className="wooden-plank-row plank-completed" data-chapter="1" title="Chapter 1: Numbers and Place Value (Completed)">
            <div className="plank-left-group">
              <img src={img("mylearning-syllabus/play-btn-green.webp")} alt="Completed" className="plank-play-badge" />
              {' '}
              <span className="plank-chapter-num">Chapter 1</span>
              {' '}
              <span className="plank-divider-bar">|</span>
              {' '}
              <span className="plank-chapter-name">Numbers and Place Value</span>
            </div>
            <div className="plank-right-group">
              <span className="plank-status-pill pill-completed">✓ Completed</span>
            </div>
          </div>
          {/* Plank 2: Addition (Continue - Active) */}
          <div className="wooden-plank-row plank-active" data-chapter="2" data-route="chapter-journey" title="Chapter 2: Addition (Click to Continue)" onClick={() => go("chapter-journey")}>
            <div className="plank-left-group">
              <img src={img("mylearning-syllabus/play-btn-orange.webp")} alt="Active" className="plank-play-badge" />
              {' '}
              <span className="plank-chapter-num">Chapter 2</span>
              {' '}
              <span className="plank-divider-bar">|</span>
              {' '}
              <span className="plank-chapter-name">Addition</span>
            </div>
            <div className="plank-right-group">
              <button className="plank-btn-continue" data-route="chapter-journey" onClick={() => go("chapter-journey")}>Continue ▶</button>
            </div>
          </div>
          {/* Plank 3: Subtraction (Locked) */}
          <div className="wooden-plank-row plank-locked" data-chapter="3" title="Chapter 3: Subtraction (Locked)">
            <div className="plank-left-group">
              <img src={img("mylearning-syllabus/play-btn-grey.webp")} alt="Locked" className="plank-play-badge" />
              {' '}
              <span className="plank-chapter-num">Chapter 3</span>
              {' '}
              <span className="plank-divider-bar">|</span>
              {' '}
              <span className="plank-chapter-name">Subtraction</span>
            </div>
            <div className="plank-right-group">
              <span className="plank-status-pill pill-locked">
                <img src={img("mylearning-syllabus/padlock-gold.webp")} alt="Lock" className="plank-lock-ico" />
                {' '}
                <span>Locked</span>
              </span>
            </div>
          </div>
          {/* Plank 4: Multiplication (Locked) */}
          <div className="wooden-plank-row plank-locked" data-chapter="4" title="Chapter 4: Multiplication (Locked)">
            <div className="plank-left-group">
              <img src={img("mylearning-syllabus/play-btn-grey.webp")} alt="Locked" className="plank-play-badge" />
              {' '}
              <span className="plank-chapter-num">Chapter 4</span>
              {' '}
              <span className="plank-divider-bar">|</span>
              {' '}
              <span className="plank-chapter-name">Multiplication</span>
            </div>
            <div className="plank-right-group">
              <span className="plank-status-pill pill-locked">
                <img src={img("mylearning-syllabus/padlock-gold.webp")} alt="Lock" className="plank-lock-ico" />
                {' '}
                <span>Locked</span>
              </span>
            </div>
          </div>
          {/* Plank 5: Division (Locked) */}
          <div className="wooden-plank-row plank-locked" data-chapter="5" title="Chapter 5: Division (Locked)">
            <div className="plank-left-group">
              <img src={img("mylearning-syllabus/play-btn-grey.webp")} alt="Locked" className="plank-play-badge" />
              {' '}
              <span className="plank-chapter-num">Chapter 5</span>
              {' '}
              <span className="plank-divider-bar">|</span>
              {' '}
              <span className="plank-chapter-name">Division</span>
            </div>
            <div className="plank-right-group">
              <span className="plank-status-pill pill-locked">
                <img src={img("mylearning-syllabus/padlock-gold.webp")} alt="Lock" className="plank-lock-ico" />
                {' '}
                <span>Locked</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
