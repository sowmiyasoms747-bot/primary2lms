import { img } from '../../assets';

// Markup ported from the original demo (index.html) by scripts/html-to-jsx.mjs.
export function SubjectsView({ go }: { go: (view: string) => void }) {
  return (
    <section className="app-view active" id="view-learning-subjects">
      <div className="hub-screen">
        <div className="qz-card qz-dashboard hub-card">
          <div className="qz-dash-head">
            <img src={img("signs/my-learning-sign.webp")} alt="My Learning" className="qz-wood-sign" />
            <p className="qz-tagline">Choose a subject and start your learning adventure!</p>
          </div>
          <div className="qz-dash-body">
            <img src={img("characters/fox-waving.webp")} alt="Waving fox" className="qz-fox qz-fox-dash" />
            <div className="qz-mode-grid hub-grid-3">
              <button className="qz-mode-card" data-learn-subject="maths" onClick={() => go('chapter-list')}>
                <img src={img("subjects/maths.webp")} alt="" className="qz-mode-icon" />
                {' '}
                <span className="qz-mode-title">Maths</span>
                {' '}
                <span className="qz-mode-desc">{"Numbers & operations"}</span>
              </button>
              {' '}
              <button className="qz-mode-card" data-learn-subject="english" onClick={() => go('chapter-list')}>
                <img src={img("subjects/english.webp")} alt="" className="qz-mode-icon" />
                {' '}
                <span className="qz-mode-title">English</span>
                {' '}
                <span className="qz-mode-desc">{"Reading & grammar"}</span>
              </button>
              {' '}
              <button className="qz-mode-card" data-learn-subject="evs" onClick={() => go('chapter-list')}>
                <img src={img("subjects/evs.webp")} alt="" className="qz-mode-icon" />
                {' '}
                <span className="qz-mode-title">EVS</span>
                {' '}
                <span className="qz-mode-desc">Our environment</span>
              </button>
              {' '}
              <button className="qz-mode-card" data-learn-subject="science" onClick={() => go('chapter-list')}>
                <img src={img("subjects/science.webp")} alt="" className="qz-mode-icon" />
                {' '}
                <span className="qz-mode-title">Science</span>
                {' '}
                <span className="qz-mode-desc">{"Explore & discover"}</span>
              </button>
              {' '}
              <button className="qz-mode-card" data-learn-subject="tamil" onClick={() => go('chapter-list')}>
                <img src={img("subjects/tamil.webp")} alt="" className="qz-mode-icon" />
                {' '}
                <span className="qz-mode-title">தமிழ்</span>
                {' '}
                <span className="qz-mode-desc">தமிழ் கற்போம்</span>
              </button>
              {' '}
              <button className="qz-mode-card" data-learn-subject="art" onClick={() => go('chapter-list')}>
                <img src={img("subjects/art-and-craft.webp")} alt="" className="qz-mode-icon" />
                {' '}
                <span className="qz-mode-title">{"Art & Craft"}</span>
                {' '}
                <span className="qz-mode-desc">{"Draw & create"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
