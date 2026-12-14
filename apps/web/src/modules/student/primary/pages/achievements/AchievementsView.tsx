import { img } from '../../assets';

// Markup ported from the original demo (index.html) by scripts/html-to-jsx.mjs.
export function AchievementsView({ screen, nav }: { screen: number; nav: (screen: number) => void }) {
  return (
    <section className="app-view active" id="view-achievements">
      {/* SCREEN 1: ACHIEVEMENTS DASHBOARD */}
      {screen === 1 && (
        <div className="flow-screen-panel active-screen" id="achScreen1" data-ach-screen="1">
          <div className="qz-card qz-dashboard hub-card">
            <div className="qz-dash-head">
              <img src={img("signs/achievements-sign.webp")} alt="Achievements" className="qz-wood-sign" />
              <p className="qz-tagline">
                Celebrate Your Learning Journey! Earn badges, collect rewards, and level up!
              </p>
            </div>
            <div className="qz-dash-body">
              <img src={img("characters/fox-with-trophy.webp")} alt="Fox with trophy" className="qz-fox qz-fox-dash" />
              <div className="qz-mode-grid">
                <button className="qz-mode-card" data-ach-nav="2" onClick={() => nav(2)}>
                  <img src={img("achievements/icons/mode-badges.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">My Badges</span>
                  {' '}
                  <span className="qz-mode-desc" id="avDashBadges">4 of 8 badges earned</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-ach-nav="5" onClick={() => nav(5)}>
                  <img src={img("achievements/icons/mode-points.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">My Points</span>
                  {' '}
                  <span className="qz-mode-desc">Level 5 • 1,250 points</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-ach-nav="6" onClick={() => nav(6)}>
                  <img src={img("achievements/icons/mode-certificates.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Certificates</span>
                  {' '}
                  <span className="qz-mode-desc">3 earned so far</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-ach-nav="7" onClick={() => nav(7)}>
                  <img src={img("achievements/icons/mode-leaderboard.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Leaderboard</span>
                  {' '}
                  <span className="qz-mode-desc">Rank #3 in class</span>
                </button>
              </div>
            </div>
            <div className="av-dash-links">
              <button className="qz-btn qz-btn-white" data-ach-nav="8" onClick={() => nav(8)}>{"🎁 Rewards & Milestones"}</button>
              {' '}
              <button className="qz-btn qz-btn-white" data-ach-nav="9" onClick={() => nav(9)}>🏅 My Summary</button>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 2: ACHIEVEMENT CATEGORIES */}
      {screen === 2 && (
        <div className="flow-screen-panel active-screen" id="achScreen2" data-ach-screen="2">
          <div className="qz-crumbs">
            <img src={img("achievements/icons/icon-star.webp")} alt="" className="qz-crumb-icon" />
            {' '}
            <button className="qz-crumb-link" data-ach-nav="1" onClick={() => nav(1)}>Achievements</button>
            {' '}
            <span className="qz-crumb-sep">›</span>
            {' '}
            <span className="qz-crumb-current">Categories</span>
          </div>
          <div className="qz-card">
            <h2 className="qz-heading">Choose an Achievement Category</h2>
            <div className="av-cat-grid">
              <button className="av-cat-tile cat-purple" data-av-action="category" data-cat="learning">
                <img src={img("achievements/icons/cat-learning.webp")} alt="" />
                <span>
                  Learning
                  <br />
                  Badges
                </span>
              </button>
              {' '}
              <button className="av-cat-tile cat-yellow" data-av-action="category" data-cat="quiz">
                <img src={img("achievements/icons/cat-quiz.webp")} alt="" />
                <span>
                  Quiz
                  <br />
                  Badges
                </span>
              </button>
              {' '}
              <button className="av-cat-tile cat-cyan" data-av-action="category" data-cat="assignment">
                <img src={img("achievements/icons/cat-assignment.webp")} alt="" />
                <span>
                  Assignment
                  <br />
                  Badges
                </span>
              </button>
              {' '}
              <button className="av-cat-tile cat-pink" data-av-action="category" data-cat="live">
                <img src={img("achievements/icons/cat-live.webp")} alt="" />
                <span>
                  Live Class
                  <br />
                  Badges
                </span>
              </button>
              {' '}
              <button className="av-cat-tile cat-orange" data-av-action="category" data-cat="streak">
                <img src={img("achievements/icons/cat-streak.webp")} alt="" />
                <span>
                  Streak
                  <br />
                  Badges
                </span>
              </button>
              {' '}
              <button className="av-cat-tile cat-lilac" data-av-action="category" data-cat="special">
                <img src={img("achievements/icons/cat-special.webp")} alt="" />
                <span>
                  Special
                  <br />
                  Badges
                </span>
              </button>
            </div>
            <div className="av-center-row">
              <button className="qz-btn qz-btn-green" data-av-action="category" data-cat="all">See All My Badges ›</button>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 3: BADGES COLLECTION */}
      {screen === 3 && (
        <div className="flow-screen-panel active-screen" id="achScreen3" data-ach-screen="3">
          <div className="qz-crumbs">
            <img src={img("achievements/icons/icon-star.webp")} alt="" className="qz-crumb-icon" />
            {' '}
            <button className="qz-crumb-link" data-ach-nav="1" onClick={() => nav(1)}>Achievements</button>
            {' '}
            <span className="qz-crumb-sep">›</span>
            {' '}
            <button className="qz-crumb-link" data-ach-nav="2" onClick={() => nav(2)}>Categories</button>
            {' '}
            <span className="qz-crumb-sep">›</span>
            {' '}
            <span className="qz-crumb-current" id="avBadgesCrumb">My Badges</span>
          </div>
          <div className="qz-card">
            <div className="av-filter-row" role="tablist">
              <button className="av-filter is-active" data-av-action="filter" data-filter="all">
                <img src={img("achievements/icons/icon-star.webp")} alt="" />
                All Badges
              </button>
              {' '}
              <button className="av-filter" data-av-action="filter" data-filter="earned">
                <img src={img("achievements/ach-circle-check.webp")} alt="" />
                Earned
              </button>
              {' '}
              <button className="av-filter" data-av-action="filter" data-filter="locked">
                <img src={img("achievements/ach-padlock-silver.webp")} alt="" />
                Locked
              </button>
            </div>
            <div className="av-badge-grid" id="avBadgeGrid"></div>
            <p className="av-empty" id="avBadgeEmpty" hidden>No badges here yet — keep learning to unlock them! 💪</p>
          </div>
        </div>
      )}
      {/* SCREEN 4: BADGE DETAILS */}
      {screen === 4 && (
        <div className="flow-screen-panel active-screen" id="achScreen4" data-ach-screen="4">
          <div className="qz-crumbs">
            <img src={img("achievements/icons/icon-star.webp")} alt="" className="qz-crumb-icon" />
            {' '}
            <button className="qz-crumb-link" data-ach-nav="1" onClick={() => nav(1)}>Achievements</button>
            {' '}
            <span className="qz-crumb-sep">›</span>
            {' '}
            <button className="qz-crumb-link" data-ach-nav="3" onClick={() => nav(3)}>My Badges</button>
            {' '}
            <span className="qz-crumb-sep">›</span>
            {' '}
            <span className="qz-crumb-current">Badge Details</span>
          </div>
          <div className="qz-card av-detail-card">
            <div className="av-detail-hero" id="avDetailHero">
              <span className="av-spark s1">✦</span>
              <span className="av-spark s2">✦</span>
              <span className="av-spark s3">✦</span>
              {' '}
              <img src={img("achievements/icons/hero-quick-learner.webp")} alt="" className="av-detail-img" id="avDetailImg" />
              {' '}
              <span className="av-detail-ribbon" id="avDetailRibbon">Quick Learner</span>
            </div>
            <div className="av-detail-info">
              <h2 className="av-detail-title" id="avDetailTitle">Quick Learner</h2>
              <span className="av-status-pill pill-img" id="avDetailStatus">
                <img src={img("achievements/icons/pill-earned.webp")} alt="Earned" className="av-earned-img" />
              </span>
              <p className="av-detail-desc" id="avDetailDesc">Awarded for completing your first chapter!</p>
              <div className="av-detail-box" id="avDetailBox"></div>
              <div className="av-detail-actions">
                <button className="qz-btn qz-btn-white" data-ach-nav="3" onClick={() => nav(3)}>‹ Back to Badges</button>
                {' '}
                <button className="qz-btn qz-btn-green" data-ach-nav="5" onClick={() => nav(5)}>View My Points ›</button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 5: POINTS & LEVEL */}
      {screen === 5 && (
        <div className="flow-screen-panel active-screen" id="achScreen5" data-ach-screen="5">
          <div className="qz-crumbs">
            <img src={img("achievements/icons/icon-star.webp")} alt="" className="qz-crumb-icon" />
            {' '}
            <button className="qz-crumb-link" data-ach-nav="1" onClick={() => nav(1)}>Achievements</button>
            {' '}
            <span className="qz-crumb-sep">›</span>
            {' '}
            <span className="qz-crumb-current">My Points</span>
          </div>
          <div className="qz-card av-points-card">
            <div className="av-points-top">
              <div className="av-level-badge">
                <img src={img("achievements/icons/level5-shield.webp")} alt="Level 5" className="av-level-img" />
              </div>
              <div className="av-points-box">
                <div className="av-points-total">
                  <img src={img("achievements/icons/points-star.webp")} alt="" className="av-points-star" />
                  <div>
                    <span className="av-points-label">Total Points</span>
                    {' '}
                    <span className="av-points-num">1,250</span>
                  </div>
                </div>
                <div className="av-next-level">
                  <span>Next Level (Level 6)</span>
                  {' '}
                  <strong>1,500 Points</strong>
                </div>
                <div className="av-glossy-row">
                  <div className="av-glossy-bar" role="progressbar" aria-valuenow={83} aria-valuemin={0} aria-valuemax={100}>
                    <div className="av-glossy-fill" style={{ width: "83%" }}></div>
                  </div>
                  <strong className="av-glossy-pct">83%</strong>
                </div>
                <div className="av-bar-caption">
                  <span>250 more points to Level 6</span>
                </div>
              </div>
            </div>
            <div className="av-path">
              <div className="av-node done">
                <span className="av-node-dot img-node">
                  <img src={img("achievements/icons/node-done-check.webp")} alt="Done" />
                </span>
                <span>Lv 1</span>
              </div>
              <div className="av-node done">
                <span className="av-node-dot img-node">
                  <img src={img("achievements/icons/node-done-check.webp")} alt="Done" />
                </span>
                <span>Lv 2</span>
              </div>
              <div className="av-node done">
                <span className="av-node-dot img-node">
                  <img src={img("achievements/icons/node-done-check.webp")} alt="Done" />
                </span>
                <span>Lv 3</span>
              </div>
              <div className="av-node done">
                <span className="av-node-dot img-node">
                  <img src={img("achievements/icons/node-done-check.webp")} alt="Done" />
                </span>
                <span>Lv 4</span>
              </div>
              <div className="av-node current">
                <span className="av-node-dot img-node">
                  <img src={img("achievements/icons/node-current-star.webp")} alt="Current level" />
                </span>
                <span>Lv 5</span>
              </div>
              <div className="av-node locked">
                <span className="av-node-dot img-node">
                  <img src={img("achievements/icons/node-locked.webp")} alt="Locked" />
                </span>
                <span>Lv 6</span>
              </div>
            </div>
            <div className="av-earn-tips">
              <span className="av-tip">
                {"📘 Finish a chapter "}
                <b>+50</b>
              </span>
              {' '}
              <span className="av-tip">
                {"🎯 Quiz 10/10 "}
                <b>+30</b>
              </span>
              {' '}
              <span className="av-tip">
                {"📝 Submit assignment "}
                <b>+20</b>
              </span>
              {' '}
              <span className="av-tip">
                {"🔥 Daily streak "}
                <b>+10</b>
              </span>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 6: CERTIFICATES */}
      {screen === 6 && (
        <div className="flow-screen-panel active-screen" id="achScreen6" data-ach-screen="6">
          <div className="qz-crumbs">
            <img src={img("achievements/icons/icon-star.webp")} alt="" className="qz-crumb-icon" />
            {' '}
            <button className="qz-crumb-link" data-ach-nav="1" onClick={() => nav(1)}>Achievements</button>
            {' '}
            <span className="qz-crumb-sep">›</span>
            {' '}
            <span className="qz-crumb-current">Certificates</span>
          </div>
          <div className="qz-card">
            <h2 className="qz-heading">My Certificates</h2>
            <div className="av-cert-layout">
              <div className="av-cert-hero">
                <img src={img("achievements/icons/sparkle-star.webp")} alt="" className="av-spark-img k1" />
                <img src={img("achievements/icons/sparkle-star.webp")} alt="" className="av-spark-img k2" />
                <img src={img("achievements/icons/sparkle-star.webp")} alt="" className="av-spark-img k3" />
                <img src={img("achievements/icons/sparkle-star.webp")} alt="" className="av-spark-img k4" />
                {' '}
                <img src={img("achievements/icons/certificate-hero.webp")} alt="Certificate" className="av-cert-img" />
              </div>
              <div className="av-cert-list" id="avCertList"></div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 7: LEADERBOARD */}
      {screen === 7 && (
        <div className="flow-screen-panel active-screen" id="achScreen7" data-ach-screen="7">
          <div className="qz-crumbs">
            <img src={img("achievements/icons/icon-star.webp")} alt="" className="qz-crumb-icon" />
            {' '}
            <button className="qz-crumb-link" data-ach-nav="1" onClick={() => nav(1)}>Achievements</button>
            {' '}
            <span className="qz-crumb-sep">›</span>
            {' '}
            <span className="qz-crumb-current">Leaderboard</span>
          </div>
          <div className="qz-card">
            <h2 className="qz-heading av-lb-title">
              <img src={img("achievements/icons/mode-leaderboard.webp")} alt="" />
              Class Leaderboard
              <img src={img("achievements/icons/mode-leaderboard.webp")} alt="" />
            </h2>
            <div className="av-tabs" role="tablist">
              <button className="av-tab is-active" data-av-action="lb-tab" data-scope="class">My Class</button>
              {' '}
              <button className="av-tab" data-av-action="lb-tab" data-scope="school">My School</button>
              {' '}
              <button className="av-tab" data-av-action="lb-tab" data-scope="all">All Students</button>
            </div>
            <div className="av-lb-table">
              <div className="av-lb-head">
                <span>Rank</span>
                <span>Student</span>
                <span>Points</span>
              </div>
              <div id="avLbRows"></div>
            </div>
            <div className="av-my-rank" id="avMyRank"></div>
          </div>
        </div>
      )}
      {/* SCREEN 8: REWARDS / MILESTONES */}
      {screen === 8 && (
        <div className="flow-screen-panel active-screen" id="achScreen8" data-ach-screen="8">
          <div className="qz-crumbs">
            <img src={img("achievements/icons/icon-star.webp")} alt="" className="qz-crumb-icon" />
            {' '}
            <button className="qz-crumb-link" data-ach-nav="1" onClick={() => nav(1)}>Achievements</button>
            {' '}
            <span className="qz-crumb-sep">›</span>
            {' '}
            <span className="qz-crumb-current">Rewards</span>
          </div>
          <div className="qz-card">
            <h2 className="qz-heading">Learning Milestones</h2>
            <div className="av-path av-milestones">
              <div className="av-node done">
                <span className="av-node-dot img-node">
                  <img src={img("achievements/icons/milestone-check.webp")} alt="Done" />
                </span>
                <span>
                  <b>5</b>
                  {" Chapters"}
                </span>
              </div>
              <div className="av-node done">
                <span className="av-node-dot img-node">
                  <img src={img("achievements/icons/milestone-check.webp")} alt="Done" />
                </span>
                <span>
                  <b>10</b>
                  {" Chapters"}
                </span>
              </div>
              <div className="av-node current">
                <span className="av-node-dot img-node">
                  <img src={img("achievements/icons/milestone-star.webp")} alt="Current" />
                </span>
                <span>
                  <b>20</b>
                  {" Chapters"}
                  <br />
                  <em>(Current)</em>
                </span>
              </div>
              <div className="av-node locked">
                <span className="av-node-dot img-node">
                  <img src={img("achievements/icons/node-locked.webp")} alt="Locked" />
                </span>
                <span>
                  <b>30</b>
                  {" Chapters"}
                </span>
              </div>
              <div className="av-node locked">
                <span className="av-node-dot img-node">
                  <img src={img("achievements/icons/node-locked.webp")} alt="Locked" />
                </span>
                <span>
                  <b>50</b>
                  {" Chapters"}
                </span>
              </div>
            </div>
            <div className="av-reward-card">
              <img src={img("icons/achievements/ach-gift-box-purple.webp")} alt="" className="av-gift" />
              <div className="av-reward-text">
                <h3>Next Reward</h3>
                <p>
                  {"Complete "}
                  <b>30 Chapters</b>
                  {" to earn the "}
                  <b>“Chapter Champion”</b>
                  {" Badge!"}
                </p>
                <div className="av-bar av-bar-gold">
                  <div className="av-bar-fill" style={{ width: "67%" }}></div>
                </div>
                <span className="av-reward-progress">20 of 30 chapters done — 10 to go!</span>
              </div>
              <button className="qz-btn qz-btn-green" data-ach-nav="9" onClick={() => nav(9)}>View Summary ›</button>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 9: ACHIEVEMENT SUMMARY */}
      {screen === 9 && (
        <div className="flow-screen-panel active-screen" id="achScreen9" data-ach-screen="9">
          <div className="qz-crumbs">
            <img src={img("achievements/icons/icon-star.webp")} alt="" className="qz-crumb-icon" />
            {' '}
            <button className="qz-crumb-link" data-ach-nav="1" onClick={() => nav(1)}>Achievements</button>
            {' '}
            <span className="qz-crumb-sep">›</span>
            {' '}
            <span className="qz-crumb-current">Summary</span>
          </div>
          <div className="qz-card av-summary-card">
            <div className="av-summary-ribbon">
              <span>My Achievement Summary</span>
            </div>
            <div className="av-summary-body">
              <img src={img("characters/fox-celebrating.webp")} alt="Celebrating fox" className="qz-fox av-summary-fox" />
              <div className="av-stat-grid">
                <div className="av-stat">
                  <img src={img("achievements/icons/summary-badges.webp")} alt="" />
                  <b id="avSumBadges">4</b>
                  <span>Badges Earned</span>
                </div>
                <div className="av-stat">
                  <img src={img("achievements/icons/summary-certificates.webp")} alt="" />
                  <b>3</b>
                  <span>Certificates</span>
                </div>
                <div className="av-stat">
                  <img src={img("achievements/icons/points-star.webp")} alt="" />
                  <b>1,250</b>
                  <span>Total Points</span>
                </div>
                <div className="av-stat">
                  <img src={img("achievements/icons/summary-level-shield.webp")} alt="" />
                  <b>Level 5</b>
                  <span>Current Level</span>
                </div>
                <div className="av-stat">
                  <img src={img("achievements/icons/cat-streak.webp")} alt="" />
                  <b>5 Days</b>
                  <span>Learning Streak</span>
                </div>
                <div className="av-stat">
                  <img src={img("achievements/icons/cat-quiz.webp")} alt="" />
                  <b>83%</b>
                  <span>Overall Progress</span>
                </div>
              </div>
            </div>
            <div className="av-center-row">
              <button className="qz-btn qz-btn-green" data-ach-nav="1" onClick={() => nav(1)}>Back to Achievements</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
