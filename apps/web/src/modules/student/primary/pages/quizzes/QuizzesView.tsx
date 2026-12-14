import { img } from '../../assets';

// Markup ported from the original demo (index.html) by scripts/html-to-jsx.mjs.
export function QuizzesView({ screen, nav }: { screen: number; nav: (screen: number) => void }) {
  return (
    <section className="app-view active" id="view-quiz">
      {/* SCREEN 1: QUIZZES DASHBOARD */}
      {screen === 1 && (
        <div className="qz-screen is-active" data-qz-screen="1">
          <div className="qz-card qz-dashboard">
            <div className="qz-dash-head">
              <img src={img("signs/quiz-sign.webp")} alt="Quizzes" className="qz-wood-sign" />
              <p className="qz-tagline">Practice, Learn and Test Your Knowledge!</p>
            </div>
            <div className="qz-dash-body">
              <img src={img("characters/fox-pencil-mascot.webp")} alt="Fox with pencil" className="qz-fox qz-fox-dash" />
              <div className="qz-mode-grid">
                <button className="qz-mode-card" data-qz-action="mode" data-mode="practice">
                  <img src={img("icons/quiz-mode-practice.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Practice Quiz</span>
                  {' '}
                  <span className="qz-mode-desc">Learn at your own pace</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-qz-action="mode" data-mode="chapter">
                  <img src={img("icons/quiz-mode-chapter.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Chapter Quiz</span>
                  {' '}
                  <span className="qz-mode-desc">Test a topic you learned</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-qz-action="weekly">
                  <img src={img("icons/quiz-mode-weekly.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Weekly Challenge</span>
                  {' '}
                  <span className="qz-mode-desc">A new challenge every week</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-qz-action="results">
                  <img src={img("icons/quiz-mode-results.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">My Results</span>
                  {' '}
                  <span className="qz-mode-desc">View your past scores</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 2: CHOOSE SUBJECT */}
      {screen === 2 && (
        <div className="qz-screen is-active" data-qz-screen="2">
          <div className="qz-crumbs">
            <img src={img("icons/stat-star-3d.webp")} alt="" className="qz-crumb-icon" />
            {' '}
            <button className="qz-crumb-link" data-qz-go="1" onClick={() => nav(1)}>Quizzes</button>
            {' '}
            <span className="qz-crumb-sep">›</span>
            {' '}
            <span className="qz-crumb-current" id="qzModeCrumb">Chapter Quiz</span>
          </div>
          <div className="qz-card">
            <h2 className="qz-heading">Choose a Subject</h2>
            <div className="qz-subject-grid">
              <button className="qz-subject-tile tile-purple" data-qz-action="subject" data-subject="maths">
                <img src={img("icons/quiz-subject-maths.webp")} alt="" />
                <span>Maths</span>
              </button>
              {' '}
              <button className="qz-subject-tile tile-orange" data-qz-action="subject" data-subject="english">
                <img src={img("icons/quiz-subject-english.webp")} alt="" />
                <span>English</span>
              </button>
              {' '}
              <button className="qz-subject-tile tile-green" data-qz-action="subject" data-subject="evs">
                <img src={img("icons/quiz-subject-evs.webp")} alt="" />
                <span>EVS</span>
              </button>
              {' '}
              <button className="qz-subject-tile tile-blue" data-qz-action="subject" data-subject="science">
                <img src={img("icons/quiz-subject-science.webp")} alt="" />
                <span>Science</span>
              </button>
              {' '}
              <button className="qz-subject-tile tile-yellow" data-qz-action="subject" data-subject="tamil">
                <img src={img("icons/quiz-subject-tamil.webp")} alt="" />
                <span>தமிழ்</span>
              </button>
              {' '}
              <button className="qz-subject-tile tile-pink" data-qz-action="subject" data-subject="art">
                <img src={img("icons/quiz-subject-art.webp")} alt="" />
                <span>{"Art & Craft"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 3: SELECT CHAPTER */}
      {screen === 3 && (
        <div className="qz-screen is-active" data-qz-screen="3">
          <div className="qz-crumbs">
            <img src={img("icons/stat-star-3d.webp")} alt="" className="qz-crumb-icon" />
            {' '}
            <button className="qz-crumb-link" data-qz-go="1" onClick={() => nav(1)}>Quizzes</button>
            {' '}
            <span className="qz-crumb-sep">›</span>
            {' '}
            <button className="qz-crumb-link" data-qz-go="2" onClick={() => nav(2)}>Maths</button>
          </div>
          <div className="qz-card qz-chapter-card">
            <div className="qz-chapter-main">
              <div className="qz-class-pill">
                <img src={img("icons/quiz-subject-maths.webp")} alt="" />
                {' '}
                <span>Maths – Class 3</span>
              </div>
              <div className="qz-chapter-list">
                <button className="qz-chapter-row is-done" data-qz-action="chapter" data-quiz="numbers">
                  <span className="qz-ch-status">✓</span>
                  {' '}
                  <span className="qz-ch-name">Chapter 1 – Numbers and Place Value</span>
                  {' '}
                  <span className="qz-ch-badge badge-done">Completed</span>
                </button>
                {' '}
                <button className="qz-chapter-row is-current" data-qz-action="chapter" data-quiz="addition">
                  <span className="qz-ch-status">▶</span>
                  {' '}
                  <span className="qz-ch-name">Chapter 2 – Addition</span>
                  {' '}
                  <span className="qz-ch-badge badge-start">Start Quiz ▶</span>
                </button>
                {' '}
                <button className="qz-chapter-row is-locked" data-qz-action="locked" data-chapter="Chapter 3 – Subtraction">
                  <span className="qz-ch-status">
                    <img src={img("icons/ach-lock.webp")} alt="Locked" />
                  </span>
                  {' '}
                  <span className="qz-ch-name">Chapter 3 – Subtraction</span>
                </button>
                {' '}
                <button className="qz-chapter-row is-locked" data-qz-action="locked" data-chapter="Chapter 4 – Multiplication">
                  <span className="qz-ch-status">
                    <img src={img("icons/ach-lock.webp")} alt="Locked" />
                  </span>
                  {' '}
                  <span className="qz-ch-name">Chapter 4 – Multiplication</span>
                </button>
                {' '}
                <button className="qz-chapter-row is-locked" data-qz-action="locked" data-chapter="Chapter 5 – Division">
                  <span className="qz-ch-status">
                    <img src={img("icons/ach-lock.webp")} alt="Locked" />
                  </span>
                  {' '}
                  <span className="qz-ch-name">Chapter 5 – Division</span>
                </button>
              </div>
            </div>
            <img src={img("characters/fox-winking-thumbs-up.webp")} alt="Fox" className="qz-fox qz-fox-chapter" />
          </div>
        </div>
      )}
      {/* SCREEN 4: QUIZ INSTRUCTIONS */}
      {screen === 4 && (
        <div className="qz-screen is-active" data-qz-screen="4">
          <div className="qz-crumbs">
            <img src={img("icons/stat-star-3d.webp")} alt="" className="qz-crumb-icon" />
            {' '}
            <button className="qz-crumb-link" data-qz-go="3" id="qzInstrCrumbParent" onClick={() => nav(3)}>Maths</button>
            {' '}
            <span className="qz-crumb-sep">›</span>
            {' '}
            <span className="qz-crumb-current" id="qzInstrCrumb">Chapter 2 – Addition</span>
          </div>
          <div className="qz-card qz-instructions">
            <img src={img("characters/fox-thumbs-up.webp")} alt="Fox giving thumbs up" className="qz-fox qz-fox-instr" />
            <div className="qz-instr-main">
              <div className="qz-instr-head">
                <img src={img("icons/quiz-clipboard-3d.webp")} alt="" className="qz-clipboard" />
                <h2 className="qz-heading" id="qzInstrTitle">Chapter Quiz – Addition</h2>
              </div>
              <ul className="qz-instr-list">
                <li>
                  <img src={img("icons/quiz-clipboard-3d.webp")} alt="" className="qz-li-icon" />
                  <span className="qz-li-label">Total Questions :</span>
                  <strong id="qzInstrCount">10</strong>
                </li>
                <li>
                  <img src={img("icons/ach-star.webp")} alt="" className="qz-li-icon" />
                  <span className="qz-li-label">Total Marks :</span>
                  <strong id="qzInstrMarks">10</strong>
                </li>
                <li>
                  <img src={img("icons/ach-clock.webp")} alt="" className="qz-li-icon" />
                  <span className="qz-li-label">Time Limit :</span>
                  <strong>10 Minutes</strong>
                </li>
                <li>
                  <img src={img("icons/ach-green-check.webp")} alt="" className="qz-li-icon" />
                  <span className="qz-li-label">Question Type :</span>
                  <strong>Multiple Choice</strong>
                </li>
              </ul>
              <button className="qz-btn qz-btn-green qz-btn-big" data-qz-action="start">Start Quiz ▶</button>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 5: ANSWER A QUESTION */}
      {screen === 5 && (
        <div className="qz-screen is-active" data-qz-screen="5">
          <div className="qz-hud">
            <span className="qz-hud-subject">
              <img src={img("icons/stat-star-3d.webp")} alt="" className="qz-hud-star" />
              <span id="qzHudSubject">Maths – Addition</span>
            </span>
            {' '}
            <span className="qz-hud-counter" id="qzHudCounter">Q 1 of 10</span>
            {' '}
            <span className="qz-hud-timer" id="qzHudTimer">
              {"⏱ "}
              <b id="qzTimerText">10:00</b>
            </span>
          </div>
          <div className="qz-card qz-question-card">
            <div className="qz-progress-dots" id="qzDots"></div>
            <h2 className="qz-question" id="qzQuestionText">What is 4 + 3 ?</h2>
            <div className="qz-options" id="qzOptions"></div>
            <p className="qz-review-note" id="qzReviewNote" hidden></p>
            <div className="qz-nav-row">
              <button className="qz-btn qz-btn-white" data-qz-action="prev">‹ Previous</button>
              {' '}
              <button className="qz-btn qz-btn-green" id="qzNextBtn" data-qz-action="next" disabled>Next ›</button>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 6: CORRECT ANSWER */}
      {screen === 6 && (
        <div className="qz-screen is-active" data-qz-screen="6">
          <div className="qz-card qz-feedback qz-feedback-correct">
            <div className="qz-star-field" aria-hidden="true">
              <img src={img("icons/stat-star-3d.webp")} alt="" className="qz-twinkle tw1" />
              {' '}
              <img src={img("icons/stat-star-3d.webp")} alt="" className="qz-twinkle tw2" />
              {' '}
              <img src={img("icons/stat-star-3d.webp")} alt="" className="qz-twinkle tw3" />
              {' '}
              <img src={img("icons/stat-star-3d.webp")} alt="" className="qz-twinkle tw4" />
              {' '}
              <img src={img("icons/stat-star-3d.webp")} alt="" className="qz-twinkle tw5" />
              {' '}
              <img src={img("icons/stat-star-3d.webp")} alt="" className="qz-twinkle tw6" />
              {' '}
              <img src={img("icons/stat-star-3d.webp")} alt="" className="qz-twinkle tw7" />
              {' '}
              <img src={img("icons/stat-star-3d.webp")} alt="" className="qz-twinkle tw8" />
            </div>
            <img src={img("characters/fox-celebrating.webp")} alt="Celebrating fox" className="qz-fox qz-fox-feedback" />
            <div className="qz-feedback-main">
              <img src={img("quiz/banner-correct.webp")} alt="Correct!" className="qz-banner-img" />
              <h3 className="qz-great">Great Job!</h3>
              <p className="qz-equation" id="qzCorrectEquation">4 + 3 = 7</p>
              <div className="qz-star-pill">
                <img src={img("icons/stat-star-3d.webp")} alt="" className="qz-pill-star" />
                +1 Star
              </div>
              <button className="qz-btn qz-btn-green qz-btn-big" data-qz-action="continue">
                <span className="qz-continue-label">Next Question</span>
                {" ›"}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 7: INCORRECT ANSWER */}
      {screen === 7 && (
        <div className="qz-screen is-active" data-qz-screen="7">
          <div className="qz-card qz-feedback qz-feedback-wrong">
            <img src={img("characters/fox-teacher-pointer.webp")} alt="Teacher fox" className="qz-fox qz-fox-feedback" />
            <div className="qz-feedback-main">
              <img src={img("quiz/banner-oops.webp")} alt="Oops! Not Quite." className="qz-banner-img" />
              <p className="qz-correct-answer">
                {"The correct answer is "}
                <strong id="qzCorrectAnswer">7</strong>
              </p>
              <div className="qz-explain">
                <div className="qz-explain-title">💡 Explanation:</div>
                <p id="qzExplainText">4 + 3 means we add 4 and 3. So, 4 + 3 = 7</p>
              </div>
              <button className="qz-btn qz-btn-green qz-btn-big" data-qz-action="continue">
                <span className="qz-continue-label">Next Question</span>
                {" ›"}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 8: QUIZ COMPLETED */}
      {screen === 8 && (
        <div className="qz-screen is-active" data-qz-screen="8">
          <div className="qz-card qz-result">
            <div className="qz-ribbon-wrap">
              <img src={img("icons/ach-trophy.webp")} alt="" className="qz-ribbon-trophy" />
              {' '}
              <img src={img("quiz/ribbon-quiz-completed.webp")} alt="Quiz Completed!" className="qz-ribbon-img" />
            </div>
            <p className="qz-result-sub" id="qzResultTitle">Chapter Quiz – Addition</p>
            <div className="qz-result-body">
              <img src={img("characters/fox-with-trophy.webp")} alt="Fox with trophy" className="qz-fox qz-fox-result" />
              <div className="qz-score-box">
                <span className="qz-score-label">Your Score</span>
                {' '}
                <span className="qz-score-big" id="qzScoreText">8 / 10</span>
                <div className="qz-score-stars" id="qzScoreStars"></div>
                <span className="qz-score-msg" id="qzScoreMsg">Great work!</span>
              </div>
              <ul className="qz-stat-list">
                <li className="stat-green">
                  <span className="qz-stat-icon">✓</span>
                  <span>Correct Answers</span>
                  <strong id="qzStatCorrect">8</strong>
                </li>
                <li className="stat-red">
                  <span className="qz-stat-icon">✕</span>
                  <span>Wrong Answers</span>
                  <strong id="qzStatWrong">2</strong>
                </li>
                <li className="stat-blue">
                  <span className="qz-stat-icon">⏱</span>
                  <span>Time Taken</span>
                  <strong id="qzStatTime">07:36</strong>
                </li>
              </ul>
            </div>
            <div className="qz-result-actions">
              <button className="qz-btn qz-btn-white" id="qzReviewBtn" data-qz-action="review">Review Answers</button>
              {' '}
              <button className="qz-btn qz-btn-blue" data-qz-action="retry">Try Again</button>
              {' '}
              <button className="qz-btn qz-btn-green" data-qz-go="1" onClick={() => nav(1)}>Back to Quizzes</button>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 9: MY RESULTS */}
      {screen === 9 && (
        <div className="qz-screen is-active" data-qz-screen="9">
          <div className="qz-crumbs">
            <img src={img("icons/stat-star-3d.webp")} alt="" className="qz-crumb-icon" />
            {' '}
            <button className="qz-crumb-link" data-qz-go="1" onClick={() => nav(1)}>Quizzes</button>
            {' '}
            <span className="qz-crumb-sep">›</span>
            {' '}
            <span className="qz-crumb-current">My Results</span>
          </div>
          <div className="qz-card">
            <img src={img("illustrations/results-wooden-sign.webp")} alt="My Quiz Results" className="qz-results-sign" />
            <div className="qz-table-wrap">
              <table className="qz-table">
                <thead>
                  <tr>
                    <th>Quiz</th>
                    <th>Score</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody id="qzHistoryBody"></tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
