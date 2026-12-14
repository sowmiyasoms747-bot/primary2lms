import { img } from '../../assets';

// Markup ported from the original demo (index.html) by scripts/html-to-jsx.mjs.
export function AskLumiView({ screen, nav }: { screen: number; nav: (screen: number) => void }) {
  return (
    <section className="app-view active" id="view-ai-buddy">
      {/* SCREEN 1: AI BUDDY HOME */}
      {screen === 1 && (
        <div className="flow-screen-panel active-screen" id="aiScreen1" data-ai-screen="1">
          <div className="qz-card qz-dashboard hub-card">
            <div className="qz-dash-head">
              <img src={img("signs/ai-buddy-sign.webp")} alt="AI Study Buddy" className="qz-wood-sign" />
              <p className="qz-tagline">Your Smart Learning Friend! What do you need help with?</p>
            </div>
            <div className="qz-dash-body">
              <img src={img("characters/ai-robot-reading.webp")} alt="AI robot reading" className="qz-fox qz-fox-dash" />
              <div className="qz-mode-grid">
                <button className="qz-mode-card" data-ai-nav="3" onClick={() => nav(3)}>
                  <img src={img("icons/ai-buddy/icon-ask-doubt.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Ask a Doubt</span>
                  {' '}
                  <span className="qz-mode-desc">Chat and get answers anytime</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-ai-nav="4" onClick={() => nav(4)}>
                  <img src={img("icons/ai-buddy/icon-explain-concept.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Easy Explanations</span>
                  {' '}
                  <span className="qz-mode-desc">Understand any topic step by step</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-ai-nav="5" onClick={() => nav(5)}>
                  <img src={img("icons/ai-buddy/icon-practice-questions.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Practice Questions</span>
                  {' '}
                  <span className="qz-mode-desc">Test yourself with quick questions</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-ai-nav="7" onClick={() => nav(7)}>
                  <img src={img("icons/ai-buddy/icon-study-plan.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">My Study Plan</span>
                  {' '}
                  <span className="qz-mode-desc">A plan made just for you</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 2: CHOOSE A HELP OPTION */}
      {screen === 2 && (
        <div className="flow-screen-panel active-screen" id="aiScreen2" data-ai-screen="2">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-ai-nav="1" onClick={() => nav(1)}>AI Study Buddy</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Get Help</span>
          </div>
          <div className="view-dashboard-card ai-help-options-card">
            <div className="ai-help-body-split">
              <div className="ai-help-mascot-col">
                <img src={img("characters/ai-robot-pointing.webp")} alt="AI Robot Pointing" className="ai-help-robot-img" />
              </div>
              <div className="ai-help-content-col">
                <h2 className="ai-help-main-title">How can I help you today?</h2>
                <div className="ai-options-grid-3x2">
                  <div className="ai-option-tile" data-ai-nav="3" onClick={() => nav(3)}>
                    <img src={img("icons/ai-buddy/icon-ask-doubt.webp")} className="ai-opt-3d-ico" alt="Ask a Doubt" />
                    {' '}
                    <span className="ai-opt-name">Ask a Doubt</span>
                  </div>
                  <div className="ai-option-tile" data-ai-nav="4" onClick={() => nav(4)}>
                    <img src={img("icons/ai-buddy/icon-explain-concept.webp")} className="ai-opt-3d-ico" alt="Explain a Concept" />
                    {' '}
                    <span className="ai-opt-name">Explain a Concept</span>
                  </div>
                  <div className="ai-option-tile" data-ai-nav="5" onClick={() => nav(5)}>
                    <img src={img("icons/ai-buddy/icon-practice-questions.webp")} className="ai-opt-3d-ico" alt="Practice Questions" />
                    {' '}
                    <span className="ai-opt-name">Practice Questions</span>
                  </div>
                  <div className="ai-option-tile" data-ai-nav="6" onClick={() => nav(6)}>
                    <img src={img("icons/ai-buddy/icon-summarize-notes.webp")} className="ai-opt-3d-ico" alt="Summarize / Notes" />
                    {' '}
                    <span className="ai-opt-name">Summarize / Notes</span>
                  </div>
                  <div className="ai-option-tile" data-ai-nav="4" onClick={() => nav(4)}>
                    <img src={img("icons/ai-buddy/icon-examples.webp")} className="ai-opt-3d-ico" alt="Examples" />
                    {' '}
                    <span className="ai-opt-name">Examples</span>
                  </div>
                  <div className="ai-option-tile" data-ai-nav="7" onClick={() => nav(7)}>
                    <img src={img("icons/ai-buddy/icon-study-plan.webp")} className="ai-opt-3d-ico" alt="Study Plan" />
                    {' '}
                    <span className="ai-opt-name">Study Plan</span>
                  </div>
                </div>
              </div>
            </div>
            <img src={img("characters/fox-reading-sitting.webp")} alt="Fox Reading" className="quiz-fox-reading-corner" />
          </div>
        </div>
      )}
      {/* SCREEN 3: CHAT WITH AI - ASK A DOUBT */}
      {screen === 3 && (
        <div className="flow-screen-panel active-screen" id="aiScreen3" data-ai-screen="3">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-ai-nav="2" onClick={() => nav(2)}>AI Study Buddy</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Chat</span>
          </div>
          <div className="view-dashboard-card ai-chat-interface-card">
            <div className="ai-chat-thread-stream">
              {/* User Message */}
              <div className="ai-msg-row user-side">
                <div className="ai-msg-bubble user-bubble-purple">
                  <span className="ai-bubble-text">Why does it rain?</span>
                </div>
                <img src={img("characters/aarav-avatar.webp")} className="chat-avatar-user" alt="Aarav" />
              </div>
              <div className="msg-timestamp-row">10:24 AM</div>
              {/* AI Bot Message */}
              <div className="ai-msg-row bot-side">
                <img src={img("characters/ai-robot-avatar.webp")} className="chat-avatar-robot" alt="AI Robot" />
                <div className="ai-msg-bubble bot-bubble-card">
                  <p className="bot-text-paragraph">
                    It rains because tiny water droplets in the clouds join together, become heavy, and fall down as rain. 🌧️
                  </p>
                  <div className="ai-msg-diagram-wrap">
                    <img src={img("illustrations/ai-visual-rain-cycle.webp")} alt="Rain Cycle Diagram" className="ai-visual-diagram-img" />
                  </div>
                  <div className="ai-msg-reactions-bar">
                    <div className="reaction-icons-group">
                      <button className="btn-reaction-ico" title="Helpful">👍</button>
                      {' '}
                      <button className="btn-reaction-ico" title="Not helpful">👎</button>
                      {' '}
                      <button className="btn-reaction-ico" title="Copy">📋</button>
                    </div>
                    <button className="btn-listen-speech">
                      <img src={img("icons/ai-buddy/icon-speaker-audio.webp")} className="pill-mini-ico" alt="Listen" />
                      {" Listen"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {/* Chat Input Bar */}
            <div className="ai-chat-input-row">
              <span className="ai-attach-clip">📎</span>
              {' '}
              <input type="text" className="ai-input-message-box" placeholder="Ask another question..." defaultValue="" />
              {' '}
              <button className="btn-ai-send-round">
                <img src={img("icons/ai-buddy/btn-chat-send-pill.webp")} className="send-pill-ico" alt="Send" />
              </button>
            </div>
            <img src={img("characters/fox-reading-sitting.webp")} alt="Fox Reading" className="quiz-fox-reading-corner" />
          </div>
        </div>
      )}
      {/* SCREEN 4: CONCEPT EXPLANATION (WITH VISUAL) */}
      {screen === 4 && (
        <div className="flow-screen-panel active-screen" id="aiScreen4" data-ai-screen="4">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-ai-nav="2" onClick={() => nav(2)}>AI Study Buddy</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Explain a Concept</span>
          </div>
          <div className="view-dashboard-card ai-chat-interface-card">
            <div className="ai-chat-thread-stream">
              {/* User Message */}
              <div className="ai-msg-row user-side">
                <div className="ai-msg-bubble user-bubble-purple">
                  <span className="ai-bubble-text">Explain Photosynthesis in simple words.</span>
                </div>
                <img src={img("characters/aarav-avatar.webp")} className="chat-avatar-user" alt="Aarav" />
              </div>
              {/* AI Bot Message */}
              <div className="ai-msg-row bot-side">
                <img src={img("characters/ai-robot-avatar.webp")} className="chat-avatar-robot" alt="AI Robot" />
                <div className="ai-msg-bubble bot-bubble-card">
                  <p className="bot-text-paragraph">
                    Photosynthesis is the process by which green plants make their own food using sunlight, water and carbon dioxide.
                  </p>
                  {/* Photosynthesis Visual Diagram */}
                  <div className="ai-photosynthesis-diagram-box">
                    <div className="diagram-elements-row">
                      <div className="diag-element-col">
                        <img src={img("illustrations/ai-sun.webp")} className="diag-element-img" alt="Sunlight" />
                        {' '}
                        <span className="diag-element-lbl">Sunlight</span>
                      </div>
                      <span className="diag-op-plus">+</span>
                      <div className="diag-element-col">
                        <img src={img("illustrations/ai-water-drop.webp")} className="diag-element-img" alt="Water" />
                        {' '}
                        <span className="diag-element-lbl">Water</span>
                      </div>
                      <span className="diag-op-arrow">➔</span>
                      <div className="diag-element-col leaf-highlight">
                        <img src={img("illustrations/ai-leaf.webp")} className="diag-element-img leaf-img" alt="Leaf" />
                        {' '}
                        <span className="diag-element-lbl font-green-bold">Photosynthesis</span>
                      </div>
                      <span className="diag-op-plus">+</span>
                      <div className="diag-element-col">
                        <div className="co2-pill-badge">
                          CO₂
                          <br />
                          <small>(Carbon Dioxide)</small>
                        </div>
                      </div>
                      <span className="diag-op-arrow">➔</span>
                      <div className="diag-element-col">
                        <img src={img("illustrations/ai-plant-food.webp")} className="diag-element-img" alt="Food" />
                        {' '}
                        <span className="diag-element-lbl">Food (for Plant)</span>
                      </div>
                    </div>
                  </div>
                  <div className="ai-msg-reactions-bar">
                    <div className="reaction-icons-group">
                      <button className="btn-reaction-ico" title="Helpful">👍</button>
                      {' '}
                      <button className="btn-reaction-ico" title="Not helpful">👎</button>
                      {' '}
                      <button className="btn-reaction-ico" title="Copy">📋</button>
                    </div>
                    <button className="btn-listen-speech">
                      <img src={img("icons/ai-buddy/icon-speaker-audio.webp")} className="pill-mini-ico" alt="Listen" />
                      {" Listen"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {/* Chat Input Bar */}
            <div className="ai-chat-input-row">
              <span className="ai-attach-clip">📎</span>
              {' '}
              <input type="text" className="ai-input-message-box" placeholder="Ask another question..." defaultValue="" />
              {' '}
              <button className="btn-ai-send-round">
                <img src={img("icons/ai-buddy/btn-chat-send-pill.webp")} className="send-pill-ico" alt="Send" />
              </button>
            </div>
            <img src={img("characters/fox-reading-sitting.webp")} alt="Fox Reading" className="quiz-fox-reading-corner" />
          </div>
        </div>
      )}
      {/* SCREEN 5: PRACTICE QUESTIONS */}
      {screen === 5 && (
        <div className="flow-screen-panel active-screen" id="aiScreen5" data-ai-screen="5">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-ai-nav="2" onClick={() => nav(2)}>AI Study Buddy</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Practice Questions</span>
          </div>
          <div className="view-dashboard-card ai-practice-stage-card">
            <div className="ai-practice-hud-pill">
              <img src={img("icons/ai-buddy/icon-calculator.webp")} className="hud-inline-ico" alt="Calculator" />
              {' '}
              <span>Practice – Addition (Class 3)</span>
            </div>
            <div className="ai-practice-body-layout">
              <div className="ai-practice-q-col">
                <h3 className="ai-q-title">Q1. What is 245 + 132 ?</h3>
                <div className="ai-q-options-list">
                  <div className="ai-option-btn-row">
                    <span className="opt-alpha-badge">A</span>
                    <span className="opt-val-text">367</span>
                  </div>
                  <div className="ai-option-btn-row correct-active">
                    <span className="opt-alpha-badge">B</span>
                    <span className="opt-val-text">377</span>
                    <img src={img("icons/ai-buddy/icon-check-green.webp")} className="opt-check-badge" alt="✓" />
                  </div>
                  <div className="ai-option-btn-row">
                    <span className="opt-alpha-badge">C</span>
                    <span className="opt-val-text">347</span>
                  </div>
                  <div className="ai-option-btn-row">
                    <span className="opt-alpha-badge">D</span>
                    <span className="opt-val-text">387</span>
                  </div>
                </div>
                <div className="ai-q-bottom-nav">
                  <span className="ai-q-progress-lbl">2 of 5 Questions</span>
                  <div className="ai-q-progress-bar">
                    <div className="progress-bar-fill" style={{ width: "40%" }}></div>
                  </div>
                </div>
              </div>
              {/* AI Robot Praise Callout */}
              <div className="ai-robot-praise-col">
                <div className="ai-praise-speech-bubble">
                  <strong>Great!</strong>
                  <br />
                  That's the correct answer! 🎉
                </div>
                <img src={img("characters/ai-robot-thumbs-up.webp")} alt="AI Robot Thumbs Up" className="ai-praise-robot-img" />
                {' '}
                <button className="btn-ai-next-purple" data-ai-nav="6" onClick={() => nav(6)}>Next ▶</button>
              </div>
            </div>
            <img src={img("characters/fox-reading-sitting.webp")} alt="Fox Reading" className="quiz-fox-reading-corner" />
          </div>
        </div>
      )}
      {/* SCREEN 6: SUMMARIZE / QUICK NOTES */}
      {screen === 6 && (
        <div className="flow-screen-panel active-screen" id="aiScreen6" data-ai-screen="6">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-ai-nav="2" onClick={() => nav(2)}>AI Study Buddy</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Summarize Notes</span>
          </div>
          <div className="view-dashboard-card ai-notes-stage-card">
            {/* Spiral Notepad Container */}
            <div className="spiral-notepad-container">
              <div className="notepad-spiral-rings">
                <span className="spiral-ring"></span>
                <span className="spiral-ring"></span>
                <span className="spiral-ring"></span>
                <span className="spiral-ring"></span>
                <span className="spiral-ring"></span>
                <span className="spiral-ring"></span>
                <span className="spiral-ring"></span>
                <span className="spiral-ring"></span>
                <span className="spiral-ring"></span>
              </div>
              <div className="notepad-inner-sheet">
                <div className="notepad-content-layout">
                  <div className="notepad-notes-col">
                    <h2 className="notepad-main-title">Quick Notes – Addition</h2>
                    <div className="notepad-bullet-item">
                      <img src={img("icons/ai-buddy/icon-check-green.webp")} className="notepad-check-ico" alt="✓" />
                      <span>Addition means finding the total.</span>
                    </div>
                    <div className="notepad-bullet-item">
                      <img src={img("icons/ai-buddy/icon-check-green.webp")} className="notepad-check-ico" alt="✓" />
                      <span>Use the + (plus) sign.</span>
                    </div>
                    <div className="notepad-bullet-item">
                      <img src={img("icons/ai-buddy/icon-check-green.webp")} className="notepad-check-ico" alt="✓" />
                      <span>We add two or more numbers.</span>
                    </div>
                    <div className="notepad-bullet-item">
                      <img src={img("icons/ai-buddy/icon-check-green.webp")} className="notepad-check-ico" alt="✓" />
                      <span>The answer is called the sum.</span>
                    </div>
                    <div className="notepad-example-box">
                      <strong>Example:</strong>
                      <br />
                      {' '}
                      <span className="example-math">245 + 132 = 377</span>
                    </div>
                  </div>
                  <div className="notepad-robot-col">
                    <img src={img("characters/ai-robot-reading.webp")} alt="AI Robot Reading" className="notepad-robot-img" />
                  </div>
                </div>
              </div>
            </div>
            <div className="notepad-bottom-actions-row">
              <button className="btn-notepad-purple">
                <img src={img("icons/ai-buddy/icon-download.webp")} className="pill-mini-ico" alt="Download" />
                {" Download Notes"}
              </button>
              {' '}
              <button className="btn-notepad-outline">
                <img src={img("icons/ai-buddy/icon-bookmark.webp")} className="pill-mini-ico" alt="Save" />
                {" Save to My Learning"}
              </button>
            </div>
            <img src={img("characters/fox-reading-sitting.webp")} alt="Fox Reading" className="quiz-fox-reading-corner" />
          </div>
        </div>
      )}
      {/* SCREEN 7: STUDY PLAN (PERSONALIZED) */}
      {screen === 7 && (
        <div className="flow-screen-panel active-screen" id="aiScreen7" data-ai-screen="7">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-ai-nav="2" onClick={() => nav(2)}>AI Study Buddy</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Study Plan</span>
          </div>
          <div className="view-dashboard-card ai-plan-stage-card">
            <div className="ai-plan-layout">
              <div className="ai-plan-mascot-col">
                <img src={img("characters/ai-robot-thumbs-up.webp")} alt="AI Robot Study Buddy" className="ai-plan-robot-img" />
              </div>
              <div className="ai-plan-items-col">
                <div className="ai-plan-header-title">
                  <img src={img("icons/ai-buddy/icon-calendar.webp")} className="plan-header-ico" alt="Calendar" />
                  <h2>My Study Plan</h2>
                </div>
                <div className="ai-plan-list">
                  <div className="ai-plan-card-row">
                    <img src={img("icons/ai-buddy/icon-explain-concept.webp")} className="plan-ico-3d" alt="Book" />
                    <div className="plan-info">
                      <span className="plan-name">{"Learn – Addition & Subtraction"}</span>
                    </div>
                    <span className="plan-time-tag">20 min</span>
                  </div>
                  <div className="ai-plan-card-row">
                    <img src={img("icons/ai-buddy/icon-study-plan.webp")} className="plan-ico-3d" alt="Target" />
                    <div className="plan-info">
                      <span className="plan-name">Practice – 10 Questions</span>
                    </div>
                    <span className="plan-time-tag">15 min</span>
                  </div>
                  <div className="ai-plan-card-row">
                    <img src={img("icons/ai-buddy/icon-summarize-notes.webp")} className="plan-ico-3d" alt="Clipboard" />
                    <div className="plan-info">
                      <span className="plan-name">Revise – Key Formulas</span>
                    </div>
                    <span className="plan-time-tag">10 min</span>
                  </div>
                  <div className="ai-plan-card-row">
                    <img src={img("icons/ai-buddy/icon-trophy.webp")} className="plan-ico-3d" alt="Trophy" />
                    <div className="plan-info">
                      <span className="plan-name">Quiz – Quick Test</span>
                    </div>
                    <span className="plan-time-tag">10 min</span>
                  </div>
                </div>
                <button className="btn-start-plan-green" data-ai-nav="5" onClick={() => nav(5)}>Start Plan ▶</button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 8: CHAT HISTORY */}
      {screen === 8 && (
        <div className="flow-screen-panel active-screen" id="aiScreen8" data-ai-screen="8">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-ai-nav="2" onClick={() => nav(2)}>AI Study Buddy</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Chat History</span>
          </div>
          <div className="view-dashboard-card ai-history-stage-card">
            <div className="ai-history-header-bar">
              <h2 className="ai-history-title">My conversations</h2>
              <button className="btn-trash-history">
                <img src={img("icons/ai-buddy/icon-trash-red.webp")} className="trash-icon-img" alt="Delete History" />
              </button>
            </div>
            <div className="ai-history-cards-list">
              <div className="ai-hist-card-row" data-ai-nav="3" onClick={() => nav(3)}>
                <img src={img("icons/ai-buddy/icon-bubble-purple.webp")} className="hist-bubble-ico" alt="Chat" />
                {' '}
                <span className="hist-query-text">Why does it rain?</span>
                {' '}
                <span className="hist-time-stamp">Today, 10:24 AM</span>
                {' '}
                <span className="hist-arrow-chevron">{">"}</span>
              </div>
              <div className="ai-hist-card-row" data-ai-nav="4" onClick={() => nav(4)}>
                <img src={img("icons/ai-buddy/icon-bubble-purple.webp")} className="hist-bubble-ico" alt="Chat" />
                {' '}
                <span className="hist-query-text">Explain Photosynthesis</span>
                {' '}
                <span className="hist-time-stamp">Today, 09:30 AM</span>
                {' '}
                <span className="hist-arrow-chevron">{">"}</span>
              </div>
              <div className="ai-hist-card-row" data-ai-nav="5" onClick={() => nav(5)}>
                <img src={img("icons/ai-buddy/icon-bubble-green.webp")} className="hist-bubble-ico" alt="Chat" />
                {' '}
                <span className="hist-query-text">Practice – Addition</span>
                {' '}
                <span className="hist-time-stamp">Yesterday, 05:15 PM</span>
                {' '}
                <span className="hist-arrow-chevron">{">"}</span>
              </div>
              <div className="ai-hist-card-row" data-ai-nav="6" onClick={() => nav(6)}>
                <img src={img("icons/ai-buddy/icon-bubble-purple.webp")} className="hist-bubble-ico" alt="Chat" />
                {' '}
                <span className="hist-query-text">Give me short notes on Division</span>
                {' '}
                <span className="hist-time-stamp">Yesterday, 04:20 PM</span>
                {' '}
                <span className="hist-arrow-chevron">{">"}</span>
              </div>
            </div>
            <img src={img("characters/fox-reading-sitting.webp")} alt="Fox Reading" className="quiz-fox-reading-corner" />
          </div>
        </div>
      )}
      {/* SCREEN 9: LEARNING INSIGHTS */}
      {screen === 9 && (
        <div className="flow-screen-panel active-screen" id="aiScreen9" data-ai-screen="9">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-ai-nav="1" onClick={() => nav(1)}>AI Study Buddy</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Insights</span>
          </div>
          <div className="view-dashboard-card ai-insights-stage-card">
            <div className="ai-insights-header-title">
              <img src={img("icons/ai-buddy/icon-barchart.webp")} className="insights-bar-ico" alt="Insights" />
              <h2>AI Learning Insights</h2>
            </div>
            <div className="ai-insights-body-grid">
              <div className="insights-gauge-col">
                <div className="gauge-center-box">
                  <img src={img("illustrations/ai-gauge-85.webp")} className="ai-gauge-85-img" alt="85% AI Practice Score" />
                </div>
                <img src={img("characters/ai-robot-thumbs-up.webp")} className="ai-insights-robot-mascot" alt="AI Robot Thumbs Up" />
              </div>
              <div className="insights-metrics-col">
                <div className="insight-metric-card">
                  <img src={img("icons/ai-buddy/icon-check-green.webp")} className="metric-check-ico" alt="✓" />
                  {' '}
                  <span className="metric-label">Doubts Asked</span>
                  {' '}
                  <span className="metric-count-badge">12</span>
                </div>
                <div className="insight-metric-card">
                  <img src={img("icons/ai-buddy/icon-check-green.webp")} className="metric-check-ico" alt="✓" />
                  {' '}
                  <span className="metric-label">Concepts Learned</span>
                  {' '}
                  <span className="metric-count-badge">8</span>
                </div>
                <div className="insight-metric-card">
                  <img src={img("icons/ai-buddy/icon-practice-questions.webp")} className="metric-check-ico" alt="Practice" />
                  {' '}
                  <span className="metric-label">Practice Questions</span>
                  {' '}
                  <span className="metric-count-badge">25</span>
                </div>
                <div className="insight-metric-card">
                  <img src={img("icons/ai-buddy/icon-summarize-notes.webp")} className="metric-check-ico" alt="Plan" />
                  {' '}
                  <span className="metric-label">Study Plans Completed</span>
                  {' '}
                  <span className="metric-count-badge">3</span>
                </div>
              </div>
            </div>
            {/* Suggestion Banner */}
            <div className="ai-suggestion-box">
              <div className="sug-bulb-ico">💡</div>
              <div className="sug-text-wrap">
                <strong>Suggestion:</strong>
                <br />
                {' '}
                <span>Revise 'Multiplication' next to improve your score!</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
