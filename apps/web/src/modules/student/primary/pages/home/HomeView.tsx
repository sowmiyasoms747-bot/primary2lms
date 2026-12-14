import { img } from '../../assets';

// Markup ported from the original demo (index.html) by scripts/html-to-jsx.mjs.
export function HomeView() {
  return (
    <div className="app-view active" id="view-home">
      {/* Treehouse & "My Learning World" Wooden Sign perched on upper-right branch */}
      <div className="treehouse-anchor" title="My Learning World Treehouse">
        <div className="treehouse-composition">
          <img src={img("illustrations/treehouse-exact.webp")} alt="My Learning World Treehouse" className="treehouse-graphic" />
          {' '}
          <img src={img("illustrations/sign-my-learning-world.webp")} alt="My Learning World Sign" className="treehouse-sign-graphic" />
        </div>
      </div>
      {/* Welcome Banner with Waving Fox Mascot & Quick Stats */}
      <section className="banner-section">
        <div className="waving-fox-anchor" title="Hi Aarav!">
          <img src={img("characters/fox-waving.webp")} alt="Waving Fox Mascot" className="waving-fox-graphic" />
        </div>
        <div className="banner-right-content">
          <div className="welcome-text-group">
            <h1 className="welcome-heading">
              {"Hi, Aarav! "}
              <span className="wave-hand">👋</span>
            </h1>
            <p className="welcome-subheading">Ready for a new learning adventure?</p>
          </div>
          {/* White Floating Stats Ribbon with 3D Glossy Icons */}
          <div className="stats-capsule-bar">
            <div className="stat-unit">
              <img src={img("icons/stat-star-3d.webp")} alt="Stars" className="stat-unit-icon" />
              <div className="stat-unit-info">
                <span className="stat-num">320</span>
                {' '}
                <span className="stat-txt">Total Stars</span>
              </div>
            </div>
            <div className="stat-sep"></div>
            <div className="stat-unit">
              <img src={img("icons/stat-flame-3d.webp")} alt="Streak" className="stat-unit-icon" />
              <div className="stat-unit-info">
                <span className="stat-num">5 Days</span>
                {' '}
                <span className="stat-txt">Streak</span>
              </div>
            </div>
            <div className="stat-sep"></div>
            <div className="stat-unit">
              <img src={img("icons/stat-crown-3d.webp")} alt="Badges" className="stat-unit-icon" />
              <div className="stat-unit-info">
                <span className="stat-num">12</span>
                {' '}
                <span className="stat-txt">Badges</span>
              </div>
            </div>
            <div className="stat-sep"></div>
            <div className="stat-unit">
              <img src={img("icons/stat-chart-3d.webp")} alt="Progress" className="stat-unit-icon" />
              <div className="stat-unit-info">
                <span className="stat-num">65%</span>
                {' '}
                <span className="stat-txt">Overall Progress</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Today's Learning Plan (User's Exact Rolled Parchment Scroll with 3D Islands) */}
      <section className="scroll-banner-wrapper">
        {/* Exact Rolled Parchment Scroll Background */}
        <img src={img("illustrations/parchment-scroll.webp")} alt="Scroll Banner" className="parchment-bg-image" />
        <div className="scroll-inner-content">
          {/* Scroll Header */}
          <div className="scroll-header-bar">
            <div className="scroll-title-badge">
              <img src={img("icons/target-dart.webp")} alt="Target Dart" className="target-dart-icon" />
              <h2>Today's Learning Plan</h2>
            </div>
            <div className="scroll-meter-block">
              <div className="custom-progress-bar-wrap">
                <img src={img("illustrations/progress-bar.webp")} alt="Progress Bar" className="progress-bar-graphic" />
              </div>
              <span className="meter-label">2 of 4 Completed</span>
            </div>
          </div>
          {/* Stepping Islands Path */}
          <div className="islands-stepping-row">
            {/* User's Dotted Stepping Wave Path */}
            <img src={img("illustrations/dotted-path.webp")} alt="Stepping Path" className="stepping-path-graphic" />
            {/* Island 1: Theory */}
            <div className="stepping-island" data-step="theory" title="Theory (Completed)">
              <img src={img("illustrations/island-theory.webp")} alt="Theory Island" className="island-img" />
              {' '}
              <span className="island-label home-island-label">Theory</span>
            </div>
            {/* Island 2: Video */}
            <div className="stepping-island" data-step="video" title="Video (Completed)">
              <img src={img("illustrations/island-video.webp")} alt="Video Island" className="island-img" />
              {' '}
              <span className="island-label home-island-label">Video</span>
            </div>
            {/* Island 3: Game Practice */}
            <div className="stepping-island" data-step="game" title="Game Practice (Locked)">
              <img src={img("illustrations/island-game.webp")} alt="Game Practice Island" className="island-img" />
              {' '}
              <span className="island-label home-island-label">Game Practice</span>
            </div>
            {/* Island 4: Class Challenge */}
            <div className="stepping-island" data-step="challenge" title="Class Challenge (Locked)">
              <img src={img("illustrations/island-challenge.webp")} alt="Class Challenge Island" className="island-img" />
              {' '}
              <span className="island-label home-island-label">Class Challenge</span>
            </div>
            {/* Island 5: Treasure Reward */}
            <div className="stepping-island" data-step="treasure" title="Treasure Reward (Locked)">
              <img src={img("illustrations/island-treasure.webp")} alt="Treasure Reward Island" className="island-img" />
              {' '}
              <span className="island-label home-island-label">Treasure Reward</span>
            </div>
          </div>
        </div>
      </section>
      {/* Explore Your Subjects */}
      <section className="subjects-section-card">
        <div className="subjects-header-row">
          <img src={img("icons/explore-subjects-book.webp")} alt="Subjects" className="subjects-title-icon" />
          <h2>Explore Your Subjects</h2>
        </div>
        <div className="subjects-grid-row">
          {/* Maths */}
          <div className="subject-card-box card-maths">
            <div className="subject-card-icon">
              <img src={img("subjects/maths.webp")} alt="Maths" />
            </div>
            <span className="subject-card-title">Maths</span>
          </div>
          {/* English */}
          <div className="subject-card-box card-english">
            <div className="subject-card-icon">
              <img src={img("subjects/english.webp")} alt="English" />
            </div>
            <span className="subject-card-title">English</span>
          </div>
          {/* EVS */}
          <div className="subject-card-box card-evs">
            <div className="subject-card-icon">
              <img src={img("subjects/evs.webp")} alt="EVS" />
            </div>
            <span className="subject-card-title">EVS</span>
          </div>
          {/* Science */}
          <div className="subject-card-box card-science">
            <div className="subject-card-icon">
              <img src={img("subjects/science.webp")} alt="Science" />
            </div>
            <span className="subject-card-title">Science</span>
          </div>
          {/* Tamil */}
          <div className="subject-card-box card-tamil">
            <div className="subject-card-icon">
              <img src={img("subjects/tamil.webp")} alt="Tamil" />
            </div>
            <span className="subject-card-title">தமிழ்</span>
          </div>
          {/* Art & Craft */}
          <div className="subject-card-box card-art">
            <div className="subject-card-icon">
              <img src={img("subjects/art-and-craft.webp")} alt="Art & Craft" />
            </div>
            <span className="subject-card-title">{"Art & Craft"}</span>
          </div>
        </div>
      </section>
      {/* Bottom 3-Card Widgets: Live Class, Pending Assignments, Leaderboard */}
      <section className="bottom-tri-row">
        {/* 1. Next Live Class */}
        <div className="tri-widget-card card-live-class">
          <div className="widget-header">
            <div className="widget-title-area">
              <img src={img("icons/icon-live-clock.webp")} alt="Live Class Clock" className="widget-head-icon" />
              <h3>Next Live Class</h3>
            </div>
            <span className="live-pill-tag">▶ LIVE</span>
          </div>
          <div className="live-class-content">
            <div className="teacher-pic-wrap">
              <img src={img("characters/teacher-card.webp")} alt="Teacher" />
            </div>
            <div className="live-class-details">
              <h4>Maths – Addition</h4>
              <p className="live-date">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2.5">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                {' '}
                <span>Today, 4:00 PM</span>
              </p>
              <button className="join-class-btn-pill">
                <span>Join Class</span>
                {' '}
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </div>
        </div>
        {/* 2. Pending Assignments */}
        <div className="tri-widget-card card-assignments">
          <div className="widget-header">
            <div className="widget-title-area">
              <img src={img("icons/icon-asg-clipboard.webp")} alt="Pending Assignments" className="widget-head-icon" />
              <h3>Pending Assignments</h3>
            </div>
            <span className="badge-asg-count">2</span>
          </div>
          <div className="assignments-vertical-list">
            <div className="asg-row-box">
              <div className="asg-left-info">
                <div className="asg-mini-icon">
                  <img src={img("icons/icon-asg-maths.webp")} alt="Maths Assignment" />
                </div>
                <div className="asg-text-stack">
                  <span className="asg-name">Maths Worksheet – Addition</span>
                  {' '}
                  <span className="asg-deadline deadline-red">Due Tomorrow</span>
                </div>
              </div>
              <span className="asg-arrow-icon">›</span>
            </div>
            <div className="asg-row-box">
              <div className="asg-left-info">
                <div className="asg-mini-icon">
                  <img src={img("subjects/evs.webp")} alt="EVS Assignment" />
                </div>
                <div className="asg-text-stack">
                  <span className="asg-name">EVS – My Environment</span>
                  {' '}
                  <span className="asg-deadline">Due in 2 Days</span>
                </div>
              </div>
              <span className="asg-arrow-icon">›</span>
            </div>
          </div>
        </div>
        {/* 3. Class Leaderboard */}
        <div className="tri-widget-card card-leaderboard">
          <div className="widget-header">
            <div className="widget-title-area">
              <img src={img("achievements/icons/cat-special.webp")} alt="Leaderboard Crown" className="widget-head-icon" />
              <h3>Class Leaderboard</h3>
            </div>
            <span className="leaderboard-subnote">Top 3 This Week</span>
          </div>
          <div className="leaderboard-podium-wrap">
            <img src={img("illustrations/leaderboard-podium-exact.webp")} alt="Class Leaderboard Podium" className="podium-img" />
          </div>
        </div>
      </section>
    </div>
  );
}
