import { img } from '../../assets';

// Markup ported from the original demo (index.html) by scripts/html-to-jsx.mjs.
export function LiveView({ screen, nav }: { screen: number; nav: (screen: number) => void }) {
  return (
    <section className="app-view active" id="view-live-classes">
      {/* SCREEN 1: DASHBOARD */}
      {screen === 1 && (
        <div className="flow-screen-panel active-screen" id="liveScreen1" data-live-screen="1">
          <div className="qz-card qz-dashboard hub-card">
            <div className="qz-dash-head">
              <img src={img("signs/live-sign.webp")} alt="Live Classes" className="qz-wood-sign" />
              <p className="qz-tagline">
                Join real-time classes with your teacher, ask doubts and learn together!
              </p>
            </div>
            <div className="qz-dash-body">
              <img src={img("characters/fox-laptop.webp")} alt="Fox with laptop" className="qz-fox qz-fox-dash" />
              <div className="qz-mode-grid">
                <button className="qz-mode-card" data-live-nav="4" onClick={() => nav(4)}>
                  <img src={img("icons/live/live-mode-join.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Join Live Class</span>
                  {' '}
                  <span className="qz-mode-desc">Enter active classroom</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-live-nav="2" onClick={() => nav(2)}>
                  <img src={img("icons/live/live-mode-upcoming.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Upcoming Classes</span>
                  {' '}
                  <span className="qz-mode-desc">{"View schedule & reminders"}</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-live-nav="9" onClick={() => nav(9)}>
                  <img src={img("icons/live/live-mode-myclasses.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">My Classes</span>
                  {' '}
                  <span className="qz-mode-desc">Attended sessions history</span>
                </button>
                {' '}
                <button className="qz-mode-card" data-live-nav="8" onClick={() => nav(8)}>
                  <img src={img("icons/live/live-mode-recordings.webp")} alt="" className="qz-mode-icon" />
                  {' '}
                  <span className="qz-mode-title">Recordings</span>
                  {' '}
                  <span className="qz-mode-desc">Replay past lessons</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 2: UPCOMING LIVE CLASSES */}
      {screen === 2 && (
        <div className="flow-screen-panel active-screen" id="liveScreen2" data-live-screen="2">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-live-nav="1" onClick={() => nav(1)}>Live Classes</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Upcoming Classes</span>
          </div>
          <div className="view-dashboard-card">
            <h2 className="section-title-bold">Upcoming Live Classes</h2>
            <div className="live-classes-schedule-list">
              <div className="live-schedule-card active-live-row">
                <div className="live-subj-badge-3d">
                  <img src={img("icons/live/badge-maths-pi.webp")} alt="Maths" className="live-subj-icon-img" />
                </div>
                <div className="live-schedule-info">
                  <h3 className="live-card-title">Maths – Addition</h3>
                  <p className="live-card-sub">Class 3 • Chapter 2</p>
                </div>
                <div className="live-time-pill">
                  <img src={img("icons/live/live-mode-upcoming.webp")} className="pill-mini-icon" alt="Date" />
                  {" Today 11:00 AM"}
                </div>
                <button className="btn-live-join-green" data-live-nav="3" onClick={() => nav(3)}>Join ▶</button>
              </div>
              <div className="live-schedule-card">
                <div className="live-subj-badge-3d">
                  <img src={img("icons/live/badge-english-book.webp")} alt="English" className="live-subj-icon-img" />
                </div>
                <div className="live-schedule-info">
                  <h3 className="live-card-title">English – Grammar</h3>
                  <p className="live-card-sub">Class 3 • Chapter 1</p>
                </div>
                <div className="live-time-pill">
                  <img src={img("icons/live/live-mode-upcoming.webp")} className="pill-mini-icon" alt="Date" />
                  {" Today 03:00 PM"}
                </div>
                <button className="btn-live-remind-blue">🔔 Remind Me</button>
              </div>
              <div className="live-schedule-card">
                <div className="live-subj-badge-3d">
                  <img src={img("icons/live/badge-science-flask.webp")} alt="Science" className="live-subj-icon-img" />
                </div>
                <div className="live-schedule-info">
                  <h3 className="live-card-title">Science – Plants</h3>
                  <p className="live-card-sub">Class 3 • Chapter 3</p>
                </div>
                <div className="live-time-pill">
                  <img src={img("icons/live/live-mode-upcoming.webp")} className="pill-mini-icon" alt="Date" />
                  {" Tomorrow 11:00 AM"}
                </div>
                <button className="btn-live-remind-blue">🔔 Remind Me</button>
              </div>
            </div>
            <img src={img("characters/fox-reading-sitting.webp")} alt="Fox Reading" className="quiz-fox-reading-corner" />
          </div>
        </div>
      )}
      {/* SCREEN 3: LIVE CLASS DETAILS */}
      {screen === 3 && (
        <div className="flow-screen-panel active-screen" id="liveScreen3" data-live-screen="3">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-live-nav="2" onClick={() => nav(2)}>Live Classes</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Maths – Addition</span>
          </div>
          <div className="view-dashboard-card live-details-card">
            <div className="live-details-layout">
              <div className="live-chalkboard-preview">
                <div className="live-board-card live-board-green" aria-label="Maths Addition Blackboard">
                  <span className="board-topic-tag">Chapter 2 • Addition</span>
                  <div className="board-eq-row">234 + 125 = ?</div>
                  <div className="board-vertical-sum">
                    <div>2 3 4</div>
                    <div>+ 1 2 5</div>
                    <div className="board-sum-line">3 5 9</div>
                  </div>
                </div>
              </div>
              <div className="live-details-meta">
                <h2 className="live-detail-heading">Maths – Addition</h2>
                <p className="live-detail-sub">Class 3 • Chapter 2</p>
                <div className="live-meta-list">
                  <div className="meta-item">
                    <img src={img("icons/live/live-mode-upcoming.webp")} className="detail-inline-icon" alt="Date" />
                    <span className="meta-label">Date :</span>
                    <span className="meta-val">19 Nov 2026</span>
                  </div>
                  <div className="meta-item">
                    <img src={img("icons/ach-clock.webp")} className="detail-inline-icon" alt="Time" />
                    <span className="meta-label">Time :</span>
                    <span className="meta-val">11:00 AM – 11:45 AM</span>
                  </div>
                  <div className="meta-item">
                    <img src={img("characters/teacher-512.webp")} className="detail-inline-icon circle-avatar" alt="Teacher" />
                    <span className="meta-label">Teacher :</span>
                    <span className="meta-val">Ms. Nandhini</span>
                  </div>
                </div>
                <button className="btn-start-quiz-green-giant btn-join-details" data-live-nav="4" onClick={() => nav(4)}>Join Live Class ▶</button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 4: JOIN LIVE CLASS PREPARATION */}
      {screen === 4 && (
        <div className="flow-screen-panel active-screen" id="liveScreen4" data-live-screen="4">
          <div className="view-dashboard-card live-prep-card">
            <div className="prep-cam-circle-giant">
              <img src={img("icons/live/live-mode-join.webp")} className="prep-cam-img" alt="Live Cam" />
            </div>
            <h2 className="prep-heading">Get Ready for the Live Class!</h2>
            <div className="prep-checklist-box">
              <div className="prep-check-row">
                <div className="prep-row-left">
                  <img src={img("icons/live/ctrl-cam.webp")} className="prep-icon-3d" alt="Camera" />
                  <span>Camera (Optional)</span>
                </div>
                <img src={img("icons/ach-green-check.webp")} className="prep-check-pill" alt="✓" />
              </div>
              <div className="prep-check-row">
                <div className="prep-row-left">
                  <img src={img("icons/live/ctrl-mic-muted.webp")} className="prep-icon-3d" alt="Microphone" />
                  <span>Microphone</span>
                </div>
                <img src={img("icons/ach-green-check.webp")} className="prep-check-pill" alt="✓" />
              </div>
              <div className="prep-check-row">
                <div className="prep-row-left">
                  <img src={img("icons/live/live-mode-recordings.webp")} className="prep-icon-3d" alt="Network" />
                  <span>Internet Connection</span>
                </div>
                <img src={img("icons/ach-green-check.webp")} className="prep-check-pill" alt="✓" />
              </div>
            </div>
            <button className="btn-start-quiz-green-giant" data-live-nav="5" onClick={() => nav(5)}>Join Now ▶</button>
            {' '}
            <img src={img("characters/fox-headphones.webp")} alt="Fox Headphones" className="quiz-fox-reading-corner" />
          </div>
        </div>
      )}
      {/* SCREEN 5: LIVE CLASS IN PROGRESS */}
      {screen === 5 && (
        <div className="flow-screen-panel active-screen" id="liveScreen5" data-live-screen="5">
          <div className="live-room-container">
            <div className="live-room-hud">
              <div className="room-hud-left">
                <img src={img("icons/live/badge-maths-pi.webp")} className="hud-subj-icon" alt="Maths" />
                <span>Maths – Addition (Class 3)</span>
              </div>
              <div className="room-hud-right">
                <span className="live-pill-red">🔴 LIVE</span>
                {' '}
                <span className="attendees-pill">👥 28</span>
                {' '}
                <span className="timer-pill-hud">⏱ 00:18:24</span>
              </div>
            </div>
            <div className="live-room-video-grid">
              <div className="teacher-main-feed-box">
                <div className="live-stage-scene">
                  <div className="live-teacher-cam-card">
                    <div className="live-teacher-photo-wrap">
                      <img src={img("characters/teacher-512.webp")} alt="Teacher Ms. Nandhini" className="live-teacher-portrait" />
                    </div>
                    <div className="live-teacher-name-pill">
                      <span className="speaking-dot" aria-hidden="true"></span>
                      {' '}
                      <span>Ms. Nandhini</span>
                    </div>
                  </div>
                  <div className="live-whiteboard-panel">
                    <div className="wb-header-row">
                      <span className="wb-badge">Whiteboard</span>
                      {' '}
                      <span className="wb-topic">Column Addition</span>
                    </div>
                    <div className="wb-horiz-eq">234 + 125 = ?</div>
                    <div className="wb-place-table" aria-label="234 plus 125 equals 359">
                      <div className="wb-place-heads">
                        <span></span>
                        <span>H</span>
                        <span>T</span>
                        <span>O</span>
                      </div>
                      <div className="wb-num-row">
                        <span></span>
                        <span>2</span>
                        <span>3</span>
                        <span>4</span>
                      </div>
                      <div className="wb-num-row wb-plus-row">
                        <span>+</span>
                        <span>1</span>
                        <span>2</span>
                        <span>5</span>
                      </div>
                      <div className="wb-num-row wb-ans-row">
                        <span></span>
                        <span>3</span>
                        <span>5</span>
                        <span>9</span>
                      </div>
                    </div>
                    <div className="wb-tip-pill">Add Ones (O) → Tens (T) → Hundreds (H)</div>
                  </div>
                </div>
              </div>
              <div className="students-cam-column">
                <div className="student-thumb-box">
                  <img src={img("illustrations/live-student-arjun.webp")} className="student-feed-img" alt="Arjun" />
                  <span className="student-name-tag">Arjun</span>
                </div>
                <div className="student-thumb-box">
                  <img src={img("illustrations/live-student-hasmitha.webp")} className="student-feed-img" alt="Hasmitha" />
                  <span className="student-name-tag">Hasmitha</span>
                </div>
                <div className="student-thumb-box">
                  <img src={img("illustrations/live-student-rohit.webp")} className="student-feed-img" alt="Rohit" />
                  <span className="student-name-tag">Rohit</span>
                </div>
              </div>
            </div>
            <div className="live-room-controls-bar">
              <div className="room-media-btns">
                <button className="meeting-ctrl-btn" id="liveToggleMic" type="button" title="Toggle Microphone">
                  <img src={img("icons/live/ctrl-mic-muted.webp")} className="ctrl-btn-img" alt="Mic" />
                </button>
                {' '}
                <button className="meeting-ctrl-btn is-active-ctrl" id="liveToggleCam" type="button" title="Toggle Camera">
                  <img src={img("icons/live/ctrl-cam.webp")} className="ctrl-btn-img" alt="Cam" />
                </button>
                {' '}
                <button className="meeting-ctrl-btn" type="button" title="Share Screen">
                  <img src={img("icons/live/ctrl-screenshare.webp")} className="ctrl-btn-img" alt="Share" />
                </button>
                {' '}
                <button className="meeting-ctrl-btn" id="liveToggleHand" type="button" title="Raise Hand">
                  <img src={img("icons/live/ctrl-hand.webp")} className="ctrl-btn-img" alt="Hand" />
                </button>
                {' '}
                <button className="meeting-ctrl-btn" data-live-nav="6" type="button" title="Class Chat" onClick={() => nav(6)}>
                  <img src={img("icons/live/ctrl-chat.webp")} className="ctrl-btn-img" alt="Chat" />
                </button>
                {' '}
                <button className="meeting-ctrl-btn" type="button" title="More Options">
                  <img src={img("icons/live/ctrl-more.webp")} className="ctrl-btn-img" alt="More" />
                </button>
              </div>
              <button className="btn-leave-meeting-red" data-live-nav="7" onClick={() => nav(7)}>Leave</button>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 6: LIVE CLASS - TOOLS & INTERACTION */}
      {screen === 6 && (
        <div className="flow-screen-panel active-screen" id="liveScreen6" data-live-screen="6">
          <div className="live-room-container">
            <div className="live-room-hud">
              <div className="room-hud-left">
                <img src={img("icons/live/badge-maths-pi.webp")} className="hud-subj-icon" alt="Maths" />
                <span>Maths – Addition (Class 3)</span>
              </div>
              <div className="room-hud-right">
                <span className="live-pill-red">🔴 LIVE</span>
                {' '}
                <span className="attendees-pill">👥 28</span>
                {' '}
                <span className="timer-pill-hud">⏱ 00:18:24</span>
              </div>
            </div>
            <div className="live-interaction-layout">
              <div className="live-tools-sidebar">
                <button className="tool-sidebar-pill">
                  <img src={img("icons/live/ctrl-hand.webp")} className="tool-icon-img" alt="Raise" />
                  <span>Raise Hand</span>
                </button>
                {' '}
                <button className="tool-sidebar-pill">
                  <img src={img("icons/ach-trophy.webp")} className="tool-icon-img" alt="Quiz" />
                  <span>Poll / Quiz</span>
                </button>
                {' '}
                <button className="tool-sidebar-pill">
                  <img src={img("icons/live/ctrl-screenshare.webp")} className="tool-icon-img" alt="Screen" />
                  <span>Share Screen</span>
                </button>
                {' '}
                <button className="tool-sidebar-pill">
                  <img src={img("icons/ach-clipboard-blue.webp")} className="tool-icon-img" alt="Notes" />
                  <span>Class Notes</span>
                </button>
                {' '}
                <button className="tool-sidebar-pill">
                  <img src={img("icons/ach-document.webp")} className="tool-icon-img" alt="Resources" />
                  <span>Resources</span>
                </button>
              </div>
              <div className="live-chat-panel">
                <div className="chat-tab-bar">
                  <button className="chat-tab active-chat-tab">Chat</button>
                  {' '}
                  <button className="chat-tab">{"Q&A"}</button>
                  {' '}
                  <button className="chat-tab">Participants</button>
                </div>
                <div className="chat-messages-stream">
                  <div className="chat-entry">
                    <span className="chat-author author-arjun">👦 Arjun:</span>
                    <span className="chat-text">Ma'am, can you explain this again?</span>
                  </div>
                  <div className="chat-entry">
                    <span className="chat-author author-hasmitha">👧 Hasmitha:</span>
                    <span className="chat-text">Yes, I also have the same doubt.</span>
                  </div>
                  <div className="chat-entry">
                    <span className="chat-author author-teacher">👩‍🏫 Ms. Nandhini:</span>
                    <span className="chat-text">Sure children! Always start adding from the ones column!</span>
                  </div>
                </div>
                <div className="chat-input-row">
                  <input type="text" className="chat-box-input" placeholder="Type a message..." />
                  {' '}
                  <button className="chat-send-btn">➤</button>
                </div>
              </div>
            </div>
            <div className="live-room-controls-bar">
              <div className="room-media-btns">
                <button className="meeting-ctrl-btn">
                  <img src={img("icons/live/ctrl-mic-muted.webp")} className="ctrl-btn-img" alt="Mic" />
                </button>
                {' '}
                <button className="meeting-ctrl-btn">
                  <img src={img("icons/live/ctrl-cam.webp")} className="ctrl-btn-img" alt="Cam" />
                </button>
                {' '}
                <button className="meeting-ctrl-btn">
                  <img src={img("icons/live/ctrl-screenshare.webp")} className="ctrl-btn-img" alt="Share" />
                </button>
                {' '}
                <button className="meeting-ctrl-btn">
                  <img src={img("icons/live/ctrl-hand.webp")} className="ctrl-btn-img" alt="Hand" />
                </button>
                {' '}
                <button className="meeting-ctrl-btn">
                  <img src={img("icons/live/ctrl-chat.webp")} className="ctrl-btn-img" alt="Chat" />
                </button>
                {' '}
                <button className="meeting-ctrl-btn">
                  <img src={img("icons/live/ctrl-more.webp")} className="ctrl-btn-img" alt="More" />
                </button>
              </div>
              <button className="btn-leave-meeting-red" data-live-nav="7" onClick={() => nav(7)}>Leave</button>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 7: LIVE CLASS COMPLETED */}
      {screen === 7 && (
        <div className="flow-screen-panel active-screen" id="liveScreen7" data-live-screen="7">
          <div className="view-dashboard-card live-completed-card">
            <div className="completed-check-giant-ring">
              <img src={img("icons/ach-green-check.webp")} className="completed-check-3d-img" alt="Completed" />
            </div>
            <h2 className="completed-heading">Live Class Completed!</h2>
            <h3 className="completed-subheading">Maths – Addition | Class 3 • Chapter 2</h3>
            <div className="completed-actions-row">
              <button className="btn-live-action-card" data-live-nav="8" onClick={() => nav(8)}>
                <img src={img("icons/live/live-mode-recordings.webp")} className="action-btn-3d-img" alt="Record" />
                <span>View Recording</span>
              </button>
              {' '}
              <button className="btn-live-action-card" data-live-nav="8" onClick={() => nav(8)}>
                <img src={img("icons/ach-clipboard-blue.webp")} className="action-btn-3d-img" alt="Notes" />
                <span>Class Notes</span>
              </button>
              {' '}
              <button className="btn-live-action-card" data-live-nav="1" onClick={() => nav(1)}>
                <img src={img("icons/quiz-mode-practice.webp")} className="action-btn-3d-img" alt="Quiz" />
                <span>Practice Quiz</span>
              </button>
            </div>
            <img src={img("characters/fox-live-celebrating.webp")} alt="Celebrating Fox" className="quiz-fox-cheer-corner" />
          </div>
        </div>
      )}
      {/* SCREEN 8: RECORDING & CLASS RESOURCES */}
      {screen === 8 && (
        <div className="flow-screen-panel active-screen" id="liveScreen8" data-live-screen="8">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-live-nav="1" onClick={() => nav(1)}>Live Classes</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">Maths – Addition</span>
          </div>
          <div className="view-dashboard-card">
            <div className="resources-tabs-strip">
              <button className="res-tab-pill active-res-pill">
                <img src={img("icons/live/live-mode-recordings.webp")} className="pill-mini-icon" alt="Record" />
                {" Recording"}
              </button>
              {' '}
              <button className="res-tab-pill">
                <img src={img("icons/ach-clipboard-blue.webp")} className="pill-mini-icon" alt="Notes" />
                {" Class Notes"}
              </button>
              {' '}
              <button className="res-tab-pill">
                <img src={img("icons/ach-document.webp")} className="pill-mini-icon" alt="Res" />
                {" Resources"}
              </button>
            </div>
            <div className="resources-body-split">
              <div className="res-video-player-wrap">
                <div className="video-mock-screen-box">
                  <div className="live-board-card live-board-green video-board-poster">
                    <span className="board-topic-tag">Recorded Lesson • Maths – Addition</span>
                    <div className="board-eq-row">234 + 125 = 359</div>
                    <button className="video-center-play-giant" type="button" aria-label="Play Recording">▶</button>
                    <div className="board-sub-note">Taught by Ms. Nandhini • 45 mins</div>
                  </div>
                </div>
                <div className="video-player-bar-container">
                  <div className="custom-video-controls-bar" aria-label="Video player controls">
                    <button className="vc-btn" type="button" aria-label="Play">▶</button>
                    {' '}
                    <span className="vc-time">00:00 / 34:20</span>
                    <div className="vc-progress-track">
                      <div className="vc-progress-fill"></div>
                    </div>
                    <span className="vc-icon" aria-hidden="true">🔊</span>
                    {' '}
                    <span className="vc-cc">CC</span>
                    {' '}
                    <span className="vc-icon" aria-hidden="true">⛶</span>
                  </div>
                </div>
              </div>
              <div className="res-downloads-list-card">
                <h3 className="downloads-title">Class Resources</h3>
                <div className="doc-download-row">
                  <img src={img("icons/live/doc-pdf.webp")} className="doc-badge-img" alt="PDF" />
                  <span>Class Notes.pdf</span>
                  <span className="dl-arrow-icon">⬇</span>
                </div>
                <div className="doc-download-row">
                  <img src={img("icons/live/doc-ppt.webp")} className="doc-badge-img" alt="PPT" />
                  <span>Examples.ppt</span>
                  <span className="dl-arrow-icon">⬇</span>
                </div>
                <div className="doc-download-row">
                  <img src={img("icons/live/doc-doc.webp")} className="doc-badge-img" alt="DOC" />
                  <span>Worksheet.pdf</span>
                  <span className="dl-arrow-icon">⬇</span>
                </div>
                <button className="btn-download-all-blue">⬇ Download All</button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* SCREEN 9: MY LIVE CLASSES - HISTORY */}
      {screen === 9 && (
        <div className="flow-screen-panel active-screen" id="liveScreen9" data-live-screen="9">
          <div className="flow-breadcrumbs-bar">
            <span className="bc-link" data-live-nav="1" onClick={() => nav(1)}>Live Classes</span>
            <span className="bc-sep">{">"}</span>
            <span className="bc-curr">My Classes</span>
          </div>
          <div className="view-dashboard-card">
            <div className="history-filter-strip">
              <button className="history-tab-pill">
                <img src={img("icons/live/live-mode-upcoming.webp")} className="pill-mini-icon" alt="Upcoming" />
                {" Upcoming (2)"}
              </button>
              {' '}
              <button className="history-tab-pill active-hist-pill">
                <img src={img("icons/ach-green-check.webp")} className="pill-mini-icon" alt="Completed" />
                {" Completed (6)"}
              </button>
              {' '}
              <button className="history-tab-pill">
                <img src={img("icons/live/live-mode-recordings.webp")} className="pill-mini-icon" alt="Recordings" />
                {" Recordings"}
              </button>
            </div>
            <div className="live-history-list">
              <div className="live-history-item">
                <div className="live-subj-badge-3d">
                  <img src={img("icons/live/badge-maths-pi.webp")} className="live-subj-icon-img" alt="Maths" />
                </div>
                <div className="history-item-info">
                  <h4 className="history-item-title">Maths – Addition</h4>
                  <p className="history-item-date">19 Nov 2026, 11:00 AM</p>
                </div>
                <span className="ch-status-pill pill-completed">
                  <img src={img("icons/ach-green-check.webp")} className="status-icon-inline" alt="✓" />
                  {" Completed"}
                </span>
                {' '}
                <button className="btn-history-view-watch" data-live-nav="8" onClick={() => nav(8)}>Watch ▶</button>
              </div>
              <div className="live-history-item">
                <div className="live-subj-badge-3d">
                  <img src={img("icons/live/badge-english-book.webp")} className="live-subj-icon-img" alt="English" />
                </div>
                <div className="history-item-info">
                  <h4 className="history-item-title">English – Grammar</h4>
                  <p className="history-item-date">18 Nov 2026, 03:00 PM</p>
                </div>
                <span className="ch-status-pill pill-completed">
                  <img src={img("icons/ach-green-check.webp")} className="status-icon-inline" alt="✓" />
                  {" Completed"}
                </span>
                {' '}
                <button className="btn-history-view-watch" data-live-nav="8" onClick={() => nav(8)}>Watch ▶</button>
              </div>
              <div className="live-history-item">
                <div className="live-subj-badge-3d">
                  <img src={img("icons/live/badge-science-flask.webp")} className="live-subj-icon-img" alt="Science" />
                </div>
                <div className="history-item-info">
                  <h4 className="history-item-title">Science – Plants</h4>
                  <p className="history-item-date">17 Nov 2026, 11:00 AM</p>
                </div>
                <span className="ch-status-pill pill-completed">
                  <img src={img("icons/ach-green-check.webp")} className="status-icon-inline" alt="✓" />
                  {" Completed"}
                </span>
                {' '}
                <button className="btn-history-view-watch" data-live-nav="8" onClick={() => nav(8)}>Watch ▶</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
