import { img } from '../../assets';

// Markup ported from the original demo (index.html) by scripts/html-to-jsx.mjs.
export function ProgressView({ screen, nav }: { screen: number; nav: (screen: number) => void }) {
  return (
    <section className="app-view active" id="view-progress">
      {/* SCREEN 1: PROGRESS DASHBOARD */}
      {screen === 1 && (
        <div className="flow-screen-panel active-screen" id="progScreen1" data-prog-screen="1">
          <div className="qz-card qz-dashboard hub-card">
            <div className="qz-dash-head">
              <img src={img("signs/progress-sign.webp")} alt="My Progress" className="qz-wood-sign" />
              <p className="qz-tagline">Track your learning, performance, and overall growth!</p>
            </div>
            <div className="qz-dash-body">
              <img src={img("characters/fox-thumbs-up.webp")} alt="Fox giving thumbs up" className="qz-fox qz-fox-dash" />
              <div className="qz-mode-grid">
                <button className="qz-mode-card" data-prog-nav="2" onClick={() => nav(2)}>
                  <img src={img("icons/stat-chart-3d.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Overall Progress</span>
                  {' '}
                  <span className="qz-mode-desc">Total syllabus completion</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-prog-nav="3" onClick={() => nav(3)}>
                  <img src={img("icons/explore-subjects-book.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Subject Progress</span>
                  {' '}
                  <span className="qz-mode-desc">Subject breakdown</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-prog-nav="5" onClick={() => nav(5)}>
                  <img src={img("icons/ach-document.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Performance Reports</span>
                  {' '}
                  <span className="qz-mode-desc">{"Scores & analytics"}</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-prog-nav="6" onClick={() => nav(6)}>
                  <img src={img("icons/stat-flame-3d.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Learning Streak</span>
                  {' '}
                  <span className="qz-mode-desc">Daily study habit</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 2: OVERALL PROGRESS - SUMMARY */}
      {screen === 2 && (
        <div className="flow-screen-panel active-screen" id="progScreen2" data-prog-screen="2">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-prog-nav="1" onClick={() => nav(1)}>Progress</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Overall Progress</span>
          </div>
          <div className="view-dashboard-card">
            <h2 className="section-title-bold">Overall Progress</h2>
            <div className="summary-split-layout">
              <div className="donut-chart-container">
                <div className="donut-ring-wrap">
                  <svg className="donut-svg" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" className="donut-bg-circle"></circle>
                    <circle cx="50" cy="50" r="40" className="donut-fill-circle" strokeDasharray="251.2" strokeDashoffset="50.2"></circle>
                  </svg>
                  <div className="donut-center-text">
                    <span className="donut-number">80%</span>
                    {' '}
                    <span className="donut-label">Completed</span>
                  </div>
                </div>
              </div>
              <div className="summary-stats-column">
                <div className="summary-stat-box">
                  <span className="stat-ico">📖</span>
                  <span className="stat-name">Chapters Completed</span>
                  <span className="stat-val-bold">16 / 20</span>
                </div>
                <div className="summary-stat-box">
                  <span className="stat-ico">🎯</span>
                  <span className="stat-name">Quizzes Completed</span>
                  <span className="stat-val-bold">12 / 15</span>
                </div>
                <div className="summary-stat-box">
                  <span className="stat-ico">📝</span>
                  <span className="stat-name">Assignments Completed</span>
                  <span className="stat-val-bold">9 / 10</span>
                </div>
                <div className="summary-stat-box">
                  <span className="stat-ico">📹</span>
                  <span className="stat-name">Live Classes Attended</span>
                  <span className="stat-val-bold">8 / 10</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 3: SUBJECT WISE PROGRESS */}
      {screen === 3 && (
        <div className="flow-screen-panel active-screen" id="progScreen3" data-prog-screen="3">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-prog-nav="1" onClick={() => nav(1)}>Progress</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Subject Progress</span>
          </div>
          <div className="view-dashboard-card">
            <h2 className="section-title-bold">Subject Progress</h2>
            <div className="subjects-progress-bars-stack">
              <div className="subj-prog-row" data-prog-nav="4" onClick={() => nav(4)}>
                <div className="subj-prog-label">
                  <img src={img("subjects/maths.webp")} alt="Maths" className="subject-progress-icon" />
                  <span className="subj-title">Maths</span>
                </div>
                <div className="subj-prog-bar-wrap">
                  <div className="subj-bar-fill bar-maths" style={{ width: "85%" }}></div>
                </div>
                <span className="subj-prog-pct">85%</span>
                {' '}
                <span className="subj-prog-frac">17 / 20</span>
                {' '}
                <span className="subj-row-arrow">›</span>
              </div>
              <div className="subj-prog-row">
                <div className="subj-prog-label">
                  <img src={img("subjects/english.webp")} alt="English" className="subject-progress-icon" />
                  <span className="subj-title">English</span>
                </div>
                <div className="subj-prog-bar-wrap">
                  <div className="subj-bar-fill bar-english" style={{ width: "78%" }}></div>
                </div>
                <span className="subj-prog-pct">78%</span>
                {' '}
                <span className="subj-prog-frac">14 / 18</span>
                {' '}
                <span className="subj-row-arrow">›</span>
              </div>
              <div className="subj-prog-row">
                <div className="subj-prog-label">
                  <img src={img("subjects/science.webp")} alt="Science" className="subject-progress-icon" />
                  <span className="subj-title">Science</span>
                </div>
                <div className="subj-prog-bar-wrap">
                  <div className="subj-bar-fill bar-science" style={{ width: "72%" }}></div>
                </div>
                <span className="subj-prog-pct">72%</span>
                {' '}
                <span className="subj-prog-frac">13 / 18</span>
                {' '}
                <span className="subj-row-arrow">›</span>
              </div>
              <div className="subj-prog-row">
                <div className="subj-prog-label">
                  <img src={img("subjects/evs.webp")} alt="EVS" className="subject-progress-icon" />
                  <span className="subj-title">EVS</span>
                </div>
                <div className="subj-prog-bar-wrap">
                  <div className="subj-bar-fill bar-evs" style={{ width: "90%" }}></div>
                </div>
                <span className="subj-prog-pct">90%</span>
                {' '}
                <span className="subj-prog-frac">18 / 20</span>
                {' '}
                <span className="subj-row-arrow">›</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 4: SUBJECT DETAILED PROGRESS (MATHS) */}
      {screen === 4 && (
        <div className="flow-screen-panel active-screen" id="progScreen4" data-prog-screen="4">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-prog-nav="3" onClick={() => nav(3)}>Progress</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-link" data-prog-nav="3" onClick={() => nav(3)}>Subject Progress</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Maths</span>
          </div>
          <div className="view-dashboard-card">
            <div className="quiz-class-badge-pill">
              <span className="badge-star-icon">π</span>
              <span className="badge-title-text">Maths – Progress</span>
            </div>
            <div className="summary-split-layout">
              <div className="donut-chart-container">
                <div className="donut-ring-wrap">
                  <svg className="donut-svg" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" className="donut-bg-circle"></circle>
                    <circle cx="50" cy="50" r="40" className="donut-fill-circle bar-maths-stroke" strokeDasharray="251.2" strokeDashoffset="37.6"></circle>
                  </svg>
                  <div className="donut-center-text">
                    <span className="donut-number">85%</span>
                    {' '}
                    <span className="donut-label">Completed</span>
                  </div>
                </div>
              </div>
              <div className="summary-stats-column">
                <div className="summary-stat-box">
                  <span className="stat-ico">✅</span>
                  <span className="stat-name">Chapters Completed</span>
                  <span className="stat-val-bold">17 / 20</span>
                </div>
                <div className="summary-stat-box">
                  <span className="stat-ico">⭐</span>
                  <span className="stat-name">Average Quiz Score</span>
                  <span className="stat-val-bold">8.5 / 10</span>
                </div>
                <div className="summary-stat-box">
                  <span className="stat-ico">📝</span>
                  <span className="stat-name">Assignments Completed</span>
                  <span className="stat-val-bold">4 / 5</span>
                </div>
                <div className="summary-stat-box">
                  <span className="stat-ico">📹</span>
                  <span className="stat-name">Live Classes Attended</span>
                  <span className="stat-val-bold">5 / 6</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 5: PERFORMANCE REPORT */}
      {screen === 5 && (
        <div className="flow-screen-panel active-screen" id="progScreen5" data-prog-screen="5">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-prog-nav="1" onClick={() => nav(1)}>Progress</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Performance Report</span>
          </div>
          <div className="view-dashboard-card">
            <h2 className="section-title-bold">Performance Report</h2>
            <div className="report-period-pill-bar">
              <button className="period-pill active-period">Weekly</button>
              {' '}
              <button className="period-pill">Monthly</button>
              {' '}
              <button className="period-pill">Term</button>
            </div>
            <div className="perf-report-body">
              <div className="barchart-card">
                <h4 className="chart-header-title">Subject Wise Score (%)</h4>
                <div className="barchart-bars-row">
                  <div className="bar-col">
                    <span className="bar-top-val">85%</span>
                    <div className="bar-stick bar-purple" style={{ height: "85%" }}></div>
                    <span className="bar-sub-label">Maths</span>
                  </div>
                  <div className="bar-col">
                    <span className="bar-top-val">78%</span>
                    <div className="bar-stick bar-orange" style={{ height: "78%" }}></div>
                    <span className="bar-sub-label">English</span>
                  </div>
                  <div className="bar-col">
                    <span className="bar-top-val">72%</span>
                    <div className="bar-stick bar-cyan" style={{ height: "72%" }}></div>
                    <span className="bar-sub-label">Science</span>
                  </div>
                  <div className="bar-col">
                    <span className="bar-top-val">90%</span>
                    <div className="bar-stick bar-green" style={{ height: "90%" }}></div>
                    <span className="bar-sub-label">EVS</span>
                  </div>
                </div>
              </div>
              <div className="overall-score-card">
                <span className="score-card-sub">Overall Score</span>
                <div className="overall-score-star-wrap">
                  <span className="star-gold">⭐</span>
                  <h2 className="overall-score-number">81%</h2>
                </div>
                <div className="score-gain-pill">▲ +6% vs Last Week</div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 6: LEARNING STREAK */}
      {screen === 6 && (
        <div className="flow-screen-panel active-screen" id="progScreen6" data-prog-screen="6">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-prog-nav="1" onClick={() => nav(1)}>Progress</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Learning Streak</span>
          </div>
          <div className="view-dashboard-card streak-display-card">
            <h2 className="section-title-bold">My Learning Streak</h2>
            <div className="streak-body-split">
              <div className="streak-calendar-badge">
                <div className="cal-badge-flame">🔥</div>
                <h1 className="streak-giant-days">7</h1>
                <span className="streak-giant-label">Days Streak!</span>
              </div>
              <div className="streak-checklist-col">
                <div className="streak-check-item">
                  <span className="check-circ">✓</span>
                  <span>Learned a Lesson</span>
                </div>
                <div className="streak-check-item">
                  <span className="check-circ">✓</span>
                  <span>Completed a Quiz</span>
                </div>
                <div className="streak-check-item">
                  <span className="check-circ">✓</span>
                  <span>Submitted an Assignment</span>
                </div>
                <div className="streak-check-item">
                  <span className="check-circ">✓</span>
                  <span>Attended a Live Class</span>
                </div>
                <div className="streak-congrats-capsule">🏆 Keep it up! You're learning consistently!</div>
              </div>
            </div>
            <img src={img("characters/fox-celebrating.webp")} alt="Fox Celebrating" className="quiz-fox-reading-corner" />
          </div>
        </div>
      )}
      {/* SCREEN 7: TIMELINE / ACTIVITY PROGRESS */}
      {screen === 7 && (
        <div className="flow-screen-panel active-screen" id="progScreen7" data-prog-screen="7">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-prog-nav="1" onClick={() => nav(1)}>Progress</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">My Learning Activity</span>
          </div>
          <div className="view-dashboard-card">
            <h2 className="section-title-bold">My Learning Activity</h2>
            <div className="activity-timeline-list">
              <div className="timeline-row">
                <div className="timeline-left-badge bg-green-glow">✓</div>
                <div className="timeline-info">
                  <span className="timeline-title">Chapter 2 – Addition Completed</span>
                </div>
                <span className="timeline-time">Today, 10:24 AM</span>
              </div>
              <div className="timeline-row">
                <div className="timeline-left-badge bg-purple-glow">▶</div>
                <div className="timeline-info">
                  <span className="timeline-title">Live Class – Maths Attended</span>
                </div>
                <span className="timeline-time">Today, 09:00 AM</span>
              </div>
              <div className="timeline-row">
                <div className="timeline-left-badge bg-gold-glow">📝</div>
                <div className="timeline-info">
                  <span className="timeline-title">Assignment – Addition Submitted</span>
                </div>
                <span className="timeline-time">Yesterday, 05:30 PM</span>
              </div>
              <div className="timeline-row">
                <div className="timeline-left-badge bg-orange-glow">💡</div>
                <div className="timeline-info">
                  <span className="timeline-title">Quiz – Chapter 1 Completed (8/10)</span>
                </div>
                <span className="timeline-time">Yesterday, 04:10 PM</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 8: PROGRESS INSIGHTS & SUGGESTIONS */}
      {screen === 8 && (
        <div className="flow-screen-panel active-screen" id="progScreen8" data-prog-screen="8">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-prog-nav="1" onClick={() => nav(1)}>Progress</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Learning Insights</span>
          </div>
          <div className="view-dashboard-card insights-card-wrap">
            <h2 className="section-title-bold">Learning Insights</h2>
            <div className="insights-body-layout">
              <div className="insights-bulb-circle">
                <span className="bulb-giant">💡</span>
              </div>
              <div className="insights-list-col">
                <div className="insight-row-item">
                  <span className="check-circ">✓</span>
                  <span>You are doing great in EVS! (90%)</span>
                </div>
                <div className="insight-row-item">
                  <span className="alert-circ">⚠️</span>
                  <span>Try to improve in Science. (72%)</span>
                </div>
                <div className="insight-row-item">
                  <span className="check-circ">✓</span>
                  <span>Complete 3 more assignments this week.</span>
                </div>
                <div className="insight-row-item">
                  <span className="check-circ">✓</span>
                  <span>Attend the next live class on Multiplication.</span>
                </div>
                <button className="btn-start-quiz-orange btn-study-plan-glow" data-prog-nav="9" onClick={() => nav(9)}>🎯 Get Study Plan ▶</button>
              </div>
            </div>
            <img src={img("characters/fox-pencil-mascot.webp")} alt="Fox Pencil" className="quiz-fox-reading-corner" />
          </div>
        </div>
      )}
      {/* SCREEN 9: PROGRESS - MILESTONE CELEBRATION */}
      {screen === 9 && (
        <div className="flow-screen-panel active-screen" id="progScreen9" data-prog-screen="9">
          <div className="view-dashboard-card milestone-celebration-card">
            <div className="result-trophy-banner-wrap">
              <img src={img("illustrations/trophy-quiz-completed.webp")} alt="Milestone" className="trophy-completed-img" />
            </div>
            <div className="chapter-completed-ribbon-wrap">
              <div className="celebration-ribbon-body">
                <span className="ribbon-text">Milestone Achieved!</span>
              </div>
            </div>
            <h2 className="milestone-headline">You have completed 80% of your learning! 🎉</h2>
            <button className="btn-start-quiz-green-giant" data-prog-nav="1" onClick={() => nav(1)}>Continue Learning ▶</button>
            {' '}
            <img src={img("characters/fox-celebrating.webp")} alt="Fox Celebrating" className="quiz-fox-cheer-corner" />
          </div>
        </div>
      )}
    </section>
  );
}
