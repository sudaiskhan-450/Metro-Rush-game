import { Link } from 'react-router-dom'
import {
  FaPlay, FaBolt, FaCoins, FaTrophy, FaMobileScreen,
  FaArrowRight, FaTrainSubway
} from 'react-icons/fa6'

function Home() {
  return (
    <main>
      <section className="hero-section">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="live-dot" /> THE ULTIMATE ENDLESS RUNNER
          </div>

          <h1>
            THE CITY IS YOURS.
            <span>RUN WITHOUT LIMITS.</span>
          </h1>

          <p className="hero-description">
            Dodge trains, avoid obstacles, collect coins and push your
            limits. The tracks never end. How far can you run?
          </p>

          <div className="hero-actions">
            <Link to="/game" className="primary-button">
              <FaPlay /> PLAY THE GAME
            </Link>
            <Link to="/how-to-play" className="secondary-button">
              HOW TO PLAY <FaArrowRight />
            </Link>
          </div>

          <div className="hero-stats">
            <div><strong>∞</strong><span>ENDLESS RUN</span></div>
            <div><strong>3</strong><span>TRACK LANES</span></div>
            <div><strong>1</strong><span>MISSION: SURVIVE</span></div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-ring ring-one" />
          <div className="visual-ring ring-two" />
          <div className="visual-card">
            <div className="visual-top">
              <span><FaTrainSubway /> METRO RUSH</span>
              <span className="visual-live">LIVE RUN</span>
            </div>
            <div className="track-visual">
              <div className="track-line left-line" />
              <div className="track-line center-line" />
              <div className="track-line right-line" />
              <div className="track-sleeper sleeper-one" />
              <div className="track-sleeper sleeper-two" />
              <div className="track-sleeper sleeper-three" />
              <div className="track-sleeper sleeper-four" />
              <div className="track-sleeper sleeper-five" />
              <div className="track-sleeper sleeper-six" />
              <div className="runner-symbol">🏃</div>
              <div className="coin-symbol coin-one">🟡</div>
              <div className="coin-symbol coin-two">🟡</div>
              <div className="train-symbol">🚇</div>
            </div>
            <div className="visual-bottom">
              <span>KEEP MOVING</span>
              <span>◈ COLLECT • DODGE • SURVIVE</span>
            </div>
          </div>
          <div className="floating-tag tag-speed"><FaBolt /> FAST PACED</div>
          <div className="floating-tag tag-coins"><FaCoins /> COLLECT COINS</div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-heading">
          <span className="section-kicker">YOUR NEXT RUN STARTS HERE</span>
          <h2>BUILT FOR THE <span>CHASE.</span></h2>
          <p>Every run is a new challenge. Every second counts.</p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon cyan"><FaBolt /></div>
            <h3>FAST ACTION</h3>
            <p>React quickly, change lanes and keep moving as the challenge gets faster.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon yellow"><FaCoins /></div>
            <h3>COLLECT REWARDS</h3>
            <p>Collect coins along the tracks and build your score with every run.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon purple"><FaTrophy /></div>
            <h3>BEAT YOUR BEST</h3>
            <p>Challenge your previous score and become the ultimate Metro Rush runner.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon green"><FaMobileScreen /></div>
            <h3>PLAY YOUR WAY</h3>
            <p>Enjoy the experience on desktop and mobile devices.</p>
          </article>
        </div>
      </section>

      <section className="developer-strip">
        <div>
          <span className="section-kicker">THE CREATOR</span>
          <h2>MADE BY <span>SUDAIS KHAN.</span></h2>
          <p>A personal game project built with React, JavaScript and Three.js.</p>
        </div>
        <Link to="/about" className="secondary-button">
          MEET THE DEVELOPER <FaArrowRight />
        </Link>
      </section>

      <section className="final-cta">
        <span className="section-kicker">READY TO RUN?</span>
        <h2>THE TRACKS ARE WAITING.</h2>
        <p>Start your run and see how long you can survive.</p>
        <Link to="/game" className="primary-button"><FaPlay /> START RUNNING</Link>
      </section>
    </main>
  )
}

export default Home
