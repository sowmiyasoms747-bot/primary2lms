import { img } from '../../assets';

// Markup ported from the original demo (index.html) by scripts/html-to-jsx.mjs.
export function AssignmentsView({ screen, nav }: { screen: number; nav: (screen: number) => void }) {
  return (
    <section className="app-view active" id="view-assignments">
      {/* SCREEN 1: ASSIGNMENTS DASHBOARD */}
      {screen === 1 && (
        <div className="flow-screen-panel active-screen" id="asgScreen1" data-asg-screen="1">
          <div className="qz-card qz-dashboard hub-card">
            <div className="qz-dash-head">
              <img src={img("signs/assignments-sign.webp")} alt="Assignments" className="qz-wood-sign" />
              <p className="qz-tagline">Complete Tasks, Practice More, and Show Your Learning!</p>
            </div>
            <div className="qz-dash-body">
              <img src={img("characters/fox-pencil-mascot.webp")} alt="Fox with pencil" className="qz-fox qz-fox-dash" />
              <div className="qz-mode-grid">
                <button className="qz-mode-card" data-asg-nav="3" onClick={() => nav(3)}>
                  <span className="hub-count count-red">3</span>
                  {' '}
                  <img src={img("icons/asg-mode-new.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">New Assignments</span>
                  {' '}
                  <span className="qz-mode-desc">3 tasks waiting for you</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-asg-nav="5" onClick={() => nav(5)}>
                  <span className="hub-count count-orange">1</span>
                  {' '}
                  <img src={img("icons/asg-mode-inprogress.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">In Progress</span>
                  {' '}
                  <span className="qz-mode-desc">Continue where you left off</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-asg-nav="9" onClick={() => nav(9)}>
                  <span className="hub-count count-green">5</span>
                  {' '}
                  <img src={img("icons/asg-mode-completed.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Completed</span>
                  {' '}
                  <span className="qz-mode-desc">See your finished work</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-asg-nav="2" onClick={() => nav(2)}>
                  <img src={img("icons/ach-clipboard-purple.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">By Subject</span>
                  {' '}
                  <span className="qz-mode-desc">Browse assignments by subject</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 2: CHOOSE SUBJECT */}
      {screen === 2 && (
        <div className="flow-screen-panel active-screen" id="asgScreen2" data-asg-screen="2">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-asg-nav="1" onClick={() => nav(1)}>Assignments</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Choose Subject</span>
          </div>
          <div className="view-dashboard-card">
            <h2 className="section-title-bold">Select a Subject</h2>
            <div className="quiz-subjects-grid">
              <div className="quiz-subject-card clay-purple" data-asg-nav="3" onClick={() => nav(3)}>
                <div className="quiz-subj-icon-box">
                  <img src={img("icons/quiz-subject-maths.webp")} alt="Maths" className="subj-img-3d" />
                </div>
                <span className="quiz-subj-name">Maths</span>
              </div>
              <div className="quiz-subject-card clay-orange" data-asg-nav="3" onClick={() => nav(3)}>
                <div className="quiz-subj-icon-box">
                  <img src={img("icons/quiz-subject-english.webp")} alt="English" className="subj-img-3d" />
                </div>
                <span className="quiz-subj-name">English</span>
              </div>
              <div className="quiz-subject-card clay-green" data-asg-nav="3" onClick={() => nav(3)}>
                <div className="quiz-subj-icon-box">
                  <img src={img("icons/quiz-subject-evs.webp")} alt="EVS" className="subj-img-3d" />
                </div>
                <span className="quiz-subj-name">EVS</span>
              </div>
              <div className="quiz-subject-card clay-cyan" data-asg-nav="3" onClick={() => nav(3)}>
                <div className="quiz-subj-icon-box">
                  <img src={img("icons/quiz-subject-science.webp")} alt="Science" className="subj-img-3d" />
                </div>
                <span className="quiz-subj-name">Science</span>
              </div>
              <div className="quiz-subject-card clay-pink" data-asg-nav="3" onClick={() => nav(3)}>
                <div className="quiz-subj-icon-box">
                  <img src={img("icons/quiz-subject-tamil.webp")} alt="Tamil" className="subj-img-3d" />
                </div>
                <span className="quiz-subj-name">தமிழ்</span>
              </div>
              <div className="quiz-subject-card clay-yellow" data-asg-nav="3" onClick={() => nav(3)}>
                <div className="quiz-subj-icon-box">
                  <img src={img("icons/quiz-subject-art.webp")} alt="Art & Craft" className="subj-img-3d" />
                </div>
                <span className="quiz-subj-name">{"Art & Craft"}</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 3: ASSIGNMENT LIST (CHOOSE CHAPTER) */}
      {screen === 3 && (
        <div className="flow-screen-panel active-screen" id="asgScreen3" data-asg-screen="3">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-asg-nav="1" onClick={() => nav(1)}>Assignments</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Maths</span>
          </div>
          {/* Syllabus Header Bar: Dropdown Pill & Progress Bar */}
          <div className="syllabus-header-bar">
            <div className="class-dropdown-pill">
              <span>Maths - Class 3</span>
              {' '}
              <span className="dropdown-arrow">▼</span>
            </div>
            <div className="chapter-overall-progress">
              <span className="progress-lbl">Overall Progress:</span>
              {' '}
              <span className="progress-pct">80%</span>
              <div className="chapter-progress-track">
                <div className="chapter-progress-fill" style={{ width: "80%" }}></div>
              </div>
            </div>
          </div>
          {/* Center Hanging Wooden Ladder Signboard */}
          <div className="wooden-ladder-signboard-wrapper">
            <div className="ladder-hanging-rope ladder-rope-left"></div>
            <div className="ladder-hanging-rope ladder-rope-right"></div>
            <div className="wooden-ladder-planks-stack">
              {/* Plank 1: Numbers and Place Value (Completed) */}
              <div className="wooden-plank-row plank-completed" data-asg-nav="4" title="Chapter 1: Numbers and Place Value" onClick={() => nav(4)}>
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
              {/* Plank 2: Addition (New Assignment - Active) */}
              <div className="wooden-plank-row plank-active" data-asg-nav="4" title="Chapter 2: Addition (Click to Start Assignment)" onClick={() => nav(4)}>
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
                  <button className="plank-btn-continue" data-asg-nav="4" onClick={() => nav(4)}>New ▶</button>
                </div>
              </div>
              {/* Plank 3: Subtraction (Not Started) */}
              <div className="wooden-plank-row plank-locked" title="Chapter 3: Subtraction">
                <div className="plank-left-group">
                  <img src={img("mylearning-syllabus/play-btn-grey.webp")} alt="Not Started" className="plank-play-badge" />
                  {' '}
                  <span className="plank-chapter-num">Chapter 3</span>
                  {' '}
                  <span className="plank-divider-bar">|</span>
                  {' '}
                  <span className="plank-chapter-name">Subtraction</span>
                </div>
                <div className="plank-right-group">
                  <span className="plank-status-pill pill-locked">
                    <span>Not Started</span>
                  </span>
                </div>
              </div>
              {/* Plank 4: Multiplication (Not Started) */}
              <div className="wooden-plank-row plank-locked" title="Chapter 4: Multiplication">
                <div className="plank-left-group">
                  <img src={img("mylearning-syllabus/play-btn-grey.webp")} alt="Not Started" className="plank-play-badge" />
                  {' '}
                  <span className="plank-chapter-num">Chapter 4</span>
                  {' '}
                  <span className="plank-divider-bar">|</span>
                  {' '}
                  <span className="plank-chapter-name">Multiplication</span>
                </div>
                <div className="plank-right-group">
                  <span className="plank-status-pill pill-locked">
                    <span>Not Started</span>
                  </span>
                </div>
              </div>
              {/* Plank 5: Division (Locked) */}
              <div className="wooden-plank-row plank-locked" title="Chapter 5: Division">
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
        </div>
      )}
      {/* SCREEN 4: ASSIGNMENT INSTRUCTIONS */}
      {screen === 4 && (
        <div className="flow-screen-panel active-screen" id="asgScreen4" data-asg-screen="4">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-asg-nav="3" onClick={() => nav(3)}>Maths</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Chapter 2 – Addition</span>
          </div>
          <div className="quiz-instructions-stage-card">
            <div className="quiz-instructions-content">
              <div className="inst-top-header">
                <img src={img("icons/quiz-clipboard-3d.webp")} alt="Clipboard" className="inst-clipboard-icon" />
                <h2 className="inst-main-title">Assignment – Addition</h2>
              </div>
              <div className="inst-details-list">
                <div className="inst-detail-item">
                  <span className="inst-item-icon">
                    <img src={img("icons/achievements/ach-document.webp")} className="pill-icon-inline" alt="Q" />
                  </span>
                  <span className="inst-item-label">Total Questions :</span>
                  <span className="inst-item-val">5</span>
                </div>
                <div className="inst-detail-item">
                  <span className="inst-item-icon">
                    <img src={img("icons/achievements/ach-clipboard-blue.webp")} className="pill-icon-inline" alt="Type" />
                  </span>
                  <span className="inst-item-label">Submission Type :</span>
                  <span className="inst-item-val">Write / Upload</span>
                </div>
                <div className="inst-detail-item">
                  <span className="inst-item-icon">
                    <img src={img("icons/achievements/ach-calendar.webp")} className="pill-icon-inline" alt="Date" />
                  </span>
                  <span className="inst-item-label">Due Date :</span>
                  <span className="inst-item-val">20 Nov 2026, 11:59 PM</span>
                </div>
                <div className="inst-detail-item">
                  <span className="inst-item-icon">
                    <img src={img("icons/achievements/ach-star.webp")} className="pill-icon-inline" alt="Marks" />
                  </span>
                  <span className="inst-item-label">Marks :</span>
                  <span className="inst-item-val">10</span>
                </div>
              </div>
              <button className="btn-start-quiz-green-giant" id="asgStartBtn" data-asg-nav="5" onClick={() => nav(5)}>Start Assignment ▶</button>
            </div>
            <img src={img("characters/fox-thumbs-up.webp")} alt="Fox Thumbs Up" className="quiz-fox-thumbs-corner" />
          </div>
        </div>
      )}
      {/* SCREEN 5: DO THE ASSIGNMENT (ANSWER & UPLOAD) */}
      {screen === 5 && (
        <div className="flow-screen-panel active-screen" id="asgScreen5" data-asg-screen="5">
          <div className="quiz-hud-top-bar">
            <div className="hud-subject-pill">
              <img src={img("icons/achievements/ach-star.webp")} className="pill-icon-inline" alt="Star" />
              {" Maths – Addition"}
            </div>
            <div className="asg-progress-dots" id="asgDots" aria-label="Assignment questions"></div>
            <div className="hud-counter-pill" id="asgHudCounter">Q 1 of 5</div>
          </div>
          <div className="view-dashboard-card asg-work-card">
            <h2 className="asg-question-title" id="asgQuestionTitle">1. Add the following numbers:</h2>
            <div className="asg-equation-large" id="asgEquationLarge">124 + 215 = ?</div>
            <div className="asg-input-wrap">
              <input type="text" className="asg-text-input" id="asgTextInput" inputMode="numeric" placeholder="Type your answer..." />
            </div>
            <div className="asg-review-feedback" id="asgReviewFeedback" hidden></div>
            <div className="asg-nav-bottom-bar">
              <button className="btn-quiz-back" id="asgPrevBtn" type="button">{"< Previous"}</button>
              {' '}
              <button className="btn-start-quiz-green btn-asg-next" id="asgNextBtn" type="button">{"Next >"}</button>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 6: SUBMIT ASSIGNMENT */}
      {screen === 6 && (
        <div className="flow-screen-panel active-screen" id="asgScreen6" data-asg-screen="6">
          <div className="view-dashboard-card asg-submit-card">
            <div className="asg-stage-split">
              <img src={img("characters/fox-celebrating.webp")} alt="Celebrating Fox" className="asg-stage-fox" />
              <div className="asg-stage-main">
                <div className="asg-submit-icon-circ">
                  <span className="asg-burst-rays" aria-hidden="true"></span>
                  {' '}
                  <img src={img("icons/achievements/ach-clipboard-purple.webp")} alt="Clipboard" className="submit-clip-img" />
                  <div className="submit-check-badge">
                    <img src={img("icons/achievements/ach-green-check.webp")} className="status-icon-inline" alt="✓" />
                  </div>
                </div>
                <h2 className="submit-main-heading">Ready to Submit?</h2>
                <p className="submit-subheading" id="asgAnsweredSummary">
                  {"You have answered "}
                  <strong>0 out of 5</strong>
                  {" questions."}
                </p>
                <div className="submit-actions-group">
                  <button className="btn-start-quiz-green-giant" data-asg-nav="7" onClick={() => nav(7)}>Submit Assignment ▶</button>
                  {' '}
                  <button className="btn-review-answers" id="asgReviewAnswersBtn" data-asg-nav="5" onClick={() => nav(5)}>✏️ Review Answers</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 7: SUBMISSION - UNDER REVIEW */}
      {screen === 7 && (
        <div className="flow-screen-panel active-screen" id="asgScreen7" data-asg-screen="7">
          <div className="view-dashboard-card asg-review-card">
            <div className="asg-stage-split">
              <img src={img("characters/fox-reading-sitting.webp")} alt="Fox Reading" className="asg-stage-fox" />
              <div className="asg-stage-main">
                <div className="hourglass-anim-wrap">
                  <img src={img("icons/ach-hourglass.webp")} alt="Under Review" className="hourglass-big-img" />
                </div>
                <h2 className="review-main-title">Assignment Submitted!</h2>
                <p className="review-body-desc">
                  Your assignment has been submitted successfully and is under review by your teacher.
                </p>
                <div className="review-status-capsule">Status: In Review</div>
                <div className="review-buttons-row">
                  <button className="btn-result-action btn-back-quizzes" data-asg-nav="8" onClick={() => nav(8)}>View Graded Result ▶</button>
                  {' '}
                  <button className="btn-result-action btn-review" data-asg-nav="1" onClick={() => nav(1)}>Back to Assignments</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 8: GRADED RESULT */}
      {screen === 8 && (
        <div className="flow-screen-panel active-screen" id="asgScreen8" data-asg-screen="8">
          <div className="quiz-result-stage-card">
            <div className="result-trophy-banner-wrap asg-result-banner-wrap">
              <div className="asg-trophy-stars-row">
                <img src={img("icons/achievements/ach-star.webp")} alt="" className="asg-banner-star side-star" />
                {' '}
                <img src={img("icons/ach-trophy.webp")} alt="Assignment Trophy" className="asg-banner-trophy" />
                {' '}
                <img src={img("icons/achievements/ach-star.webp")} alt="" className="asg-banner-star side-star" />
              </div>
              <div className="asg-result-ribbon">Assignment Result</div>
            </div>
            <div className="result-body-layout">
              <div className="result-score-col">
                <img src={img("characters/fox-thumbs-up.webp")} alt="Fox Result" className="fox-result-cheer-img" />
                <div className="result-score-box">
                  <span className="score-box-sub">Score</span>
                  <h1 className="score-box-big" id="asgScoreBig">8 / 10</h1>
                </div>
              </div>
              <div className="result-stats-col">
                <div className="result-stat-item item-green">
                  <div className="stat-left">
                    <img src={img("icons/achievements/ach-green-check.webp")} className="pill-icon-inline" alt="✓" />
                    <span className="stat-name">Correct Answers :</span>
                  </div>
                  <span className="stat-number" id="asgStatCorrect">4</span>
                </div>
                <div className="result-stat-item item-red">
                  <div className="stat-left">
                    <img src={img("icons/ach-red-x.webp")} className="pill-icon-inline" alt="✕" />
                    <span className="stat-name">Wrong Answers :</span>
                  </div>
                  <span className="stat-number" id="asgStatWrong">1</span>
                </div>
                <div className="result-stat-item item-blue">
                  <div className="stat-left">
                    <img src={img("icons/ach-clock.webp")} className="pill-icon-inline" alt="Clock" />
                    <span className="stat-name">Not Answered :</span>
                  </div>
                  <span className="stat-number" id="asgStatUnanswered">0</span>
                </div>
              </div>
            </div>
            <div className="result-actions-row">
              <button className="btn-result-action btn-review" id="asgViewAnswersBtn" type="button">👁️ View Answers</button>
              {' '}
              <button className="btn-result-action btn-retry" id="asgTryAgainBtn" type="button">🔄 Try Again</button>
              {' '}
              <button className="btn-result-action btn-back-quizzes" data-asg-nav="9" onClick={() => nav(9)}>My Assignments ▶</button>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 9: MY ASSIGNMENTS - HISTORY */}
      {screen === 9 && (
        <div className="flow-screen-panel active-screen" id="asgScreen9" data-asg-screen="9">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-asg-nav="1" onClick={() => nav(1)}>Assignments</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">My Assignments</span>
          </div>
          <div className="quiz-results-history-stage-card">
            <div className="results-wood-title-wrap asg-wood-banner-wrap">
              <img src={img("assignment/glossy-cartoon-wooden-signboard-with-green-leaves.webp")} alt="" className="asg-wood-banner-img" />
              {' '}
              <span className="asg-wood-banner-text">My Assignments</span>
            </div>
            <div className="results-table-card">
              <table className="quiz-history-table">
                <thead>
                  <tr>
                    <th>Assignment</th>
                    <th>Subject</th>
                    <th>Score</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="quiz-name-cell">Addition – Chapter 2</td>
                    <td>Maths</td>
                    <td>
                      <span className="score-pill-badge badge-green-score">8 / 10</span>
                    </td>
                    <td>
                      <span className="ch-status-pill pill-completed">Completed</span>
                    </td>
                    <td className="date-cell">19 Nov 2026</td>
                    <td>
                      <button className="btn-history-view" data-asg-nav="8" onClick={() => nav(8)}>View ▶</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="quiz-name-cell">Numbers – Chapter 1</td>
                    <td>Maths</td>
                    <td>
                      <span className="score-pill-badge badge-green-score">10 / 10</span>
                    </td>
                    <td>
                      <span className="ch-status-pill pill-completed">Completed</span>
                    </td>
                    <td className="date-cell">15 Nov 2026</td>
                    <td>
                      <button className="btn-history-view" data-asg-nav="8" onClick={() => nav(8)}>View ▶</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="quiz-name-cell">Worksheet – EVS</td>
                    <td>EVS</td>
                    <td>
                      <span className="score-pill-badge badge-orange-score">7 / 10</span>
                    </td>
                    <td>
                      <span className="ch-status-pill pill-completed">Completed</span>
                    </td>
                    <td className="date-cell">12 Nov 2026</td>
                    <td>
                      <button className="btn-history-view" data-asg-nav="8" onClick={() => nav(8)}>View ▶</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="quiz-name-cell">Reading Practice</td>
                    <td>English</td>
                    <td>—</td>
                    <td>
                      <span className="review-status-capsule status-inline">In Review</span>
                    </td>
                    <td className="date-cell">11 Nov 2026</td>
                    <td>
                      <button className="btn-history-view" data-asg-nav="7" onClick={() => nav(7)}>View ▶</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
