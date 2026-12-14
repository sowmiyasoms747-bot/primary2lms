import { img } from '../../assets';

// Markup ported from the original demo (index.html) by scripts/html-to-jsx.mjs.
export function JourneyView({ go }: { go: (view: string) => void }) {
  return (
    <section className="app-view active" id="view-chapter-journey">
      <div className="breadcrumbs-bar">
        <a href="#learning" className="breadcrumb-link" data-route="learning-subjects" onClick={() => go("learning-subjects")}>My Learning</a>
        {' '}
        <span className="bc-sep">{">"}</span>
        {' '}
        <a href="#maths" className="breadcrumb-link" data-route="chapter-list" onClick={() => go("chapter-list")}>Maths</a>
        {' '}
        <span className="bc-sep">{">"}</span>
        {' '}
        <span className="bc-curr">Addition</span>
      </div>
      {/* Chapter Header Intro Card */}
      <div className="journey-top-intro-card">
        <div className="journey-header-intro">
          <h1 className="journey-heading">Addition</h1>
          <p className="journey-subheading">Learn, Practice, Play and Win Rewards!</p>
        </div>
        {/* Dynamic Notification / Completion Banner Slot */}
        <div className="journey-banner-slot" id="journeyBannerSlot">
          {/* Default (Stage 1): Notice capsule */}
          <div className="journey-notice-capsule">
            <span className="notice-icon">ℹ️</span>
            {' '}
            <span className="notice-text">Start the chapter! Only Theory is available now.</span>
          </div>
        </div>
      </div>
      {/* Addition Chapter Journey: Rolled Parchment Scroll with 3D Stepping Islands (Exact Home Page Structure) */}
      <section className="scroll-banner-wrapper">
        {/* Exact Rolled Parchment Scroll Background */}
        <img src={img("illustrations/parchment-scroll.webp")} alt="Scroll Banner" className="parchment-bg-image" />
        <div className="scroll-inner-content">
          {/* Scroll Header */}
          <div className="scroll-header-bar">
            <div className="scroll-title-badge">
              <img src={img("icons/target-dart.webp")} alt="Target Dart" className="target-dart-icon" />
              <h2>Addition Chapter Journey</h2>
            </div>
            <div className="scroll-meter-block">
              <div className="custom-progress-bar-wrap">
                <img src={img("illustrations/progress-bar.webp")} alt="Progress Bar" className="progress-bar-graphic" />
              </div>
              <span className="meter-label" id="journeyProgressLabel">0 of 4 Completed</span>
            </div>
          </div>
          {/* Stepping Islands Path with Dotted Trail & Floating Bob Animation */}
          <div className="islands-stepping-row" id="journeySteppingStonesContainer">
            {/* User's Dotted Stepping Wave Path */}
            <img src={img("illustrations/dotted-path.webp")} alt="Stepping Path" className="stepping-path-graphic" />
            {/* Island 1: Theory */}
            <div className="stepping-island" data-step="theory" data-station="theory" id="nodeTheory" title="Theory Lesson (Click to Start)">
              <img src={img("illustrations/island-theory-active.webp")} alt="Theory Island" className="island-img" id="imgIslandTheory" />
              {' '}
              <span className="island-label">Theory</span>
              <div className="island-halo-pulse pulse-halo-green" id="haloTheory"></div>
            </div>
            {/* Island 2: Video */}
            <div className="stepping-island island-locked" data-step="video" data-station="video" id="nodeVideo" title="Video Lesson">
              <img src={img("illustrations/island-video-active.webp")} alt="Video Island" className="island-img" id="imgIslandVideo" />
              {' '}
              <img src={img("learning-plan/badge-lock-clean.webp")} alt="Locked" className="island-lock-badge" />
              {' '}
              <span className="island-label">Video</span>
              <div className="island-halo-pulse pulse-halo-purple" id="haloVideo" style={{ display: "none" }}></div>
            </div>
            {/* Island 3: Game Practice */}
            <div className="stepping-island island-locked" data-step="game" data-station="game" id="nodeGame" title="Game Practice">
              <img src={img("illustrations/island-game-active.webp")} alt="Game Practice Island" className="island-img" id="imgIslandGame" />
              {' '}
              <img src={img("learning-plan/badge-lock-clean.webp")} alt="Locked" className="island-lock-badge" />
              {' '}
              <span className="island-label">Game Practice</span>
              <div className="island-halo-pulse pulse-halo-yellow" id="haloGame" style={{ display: "none" }}></div>
            </div>
            {/* Island 4: Class Challenge */}
            <div className="stepping-island island-locked" data-step="challenge" data-station="challenge" id="nodeChallenge" title="Class Challenge">
              <img src={img("illustrations/island-challenge-active.webp")} alt="Class Challenge Island" className="island-img" id="imgIslandChallenge" />
              {' '}
              <img src={img("learning-plan/badge-lock-clean.webp")} alt="Locked" className="island-lock-badge" />
              {' '}
              <span className="island-label">Class Challenge</span>
              <div className="island-halo-pulse pulse-halo-gold" id="haloChallenge" style={{ display: "none" }}></div>
            </div>
            {/* Island 5: Treasure Reward */}
            <div className="stepping-island island-locked" data-step="treasure" data-station="treasure" id="nodeTreasure" title="Treasure Reward">
              <img src={img("illustrations/island-treasure-done.webp")} alt="Treasure Reward Island" className="island-img" id="imgIslandTreasure" />
              {' '}
              <img src={img("learning-plan/badge-lock-clean.webp")} alt="Locked" className="island-lock-badge" />
              {' '}
              <span className="island-label">Treasure Reward</span>
              <div className="island-halo-pulse pulse-halo-treasure" id="haloTreasure" style={{ display: "none" }}></div>
              <div className="treasure-sparkle-fx" id="treasureSparkleFx" style={{ display: "none" }}></div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
