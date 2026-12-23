
import { Link } from 'react-router-dom'
import {
  FaGithub,
  FaCode,
  FaGamepad,
  FaGraduationCap,
  FaArrowRight,
  FaExternalLinkAlt,
  FaRocket
} from 'react-icons/fa'
import './About.css'

function About() {
  const technologies = [
    'React',
    'JavaScript',
    'Three.js',
    'React Three Fiber',
    'Vite',
    'CSS'
  ]

  return (
    <main className="content-page about-page">

      <section className="about-hero">
        <span className="section-kicker">BEHIND THE TRACKS</span>
        <h1>
          BUILT TO <span>RUN.</span>
          <br />
          CREATED TO <span>INSPIRE.</span>
        </h1>
        <p>
          Discover the story, technology and developer behind Metro Rush.
        </p>
      </section>

      <section className="about-grid">

        <article className="about-panel game-about-panel">
          <div className="about-icon">
            <FaGamepad />
          </div>

          <span className="section-kicker">01 / THE GAME</span>
          <h2>MORE THAN JUST A RUN.</h2>

          <p>
            Metro Rush is a 3D endless-runner game where speed,
            timing and quick decisions determine how far you can go.
          </p>

          <p>
            Run across three lanes, dodge approaching trains,
            jump over obstacles, slide under barriers and collect
            coins as you chase your highest score.
          </p>

          <div className="about-game-stats">
            <div>
              <strong>3</strong>
              <span>RUNNING LANES</span>
            </div>
            <div>
              <strong>3D</strong>
              <span>GAME WORLD</span>
            </div>
            <div>
              <strong>∞</strong>
              <span>ENDLESS RUN</span>
            </div>
          </div>

          <Link to="/game" className="about-primary-link">
            PLAY METRO RUSH <FaArrowRight />
          </Link>
        </article>

        <article className="about-panel developer-panel">
          <div className="developer-photo-wrap">
            <div className="developer-photo-glow" />
            <img
              src="/images/sudais-khan.jpg"
              alt="Sudais Khan"
              className="developer-photo"
            />
            <span className="developer-photo-label">
              GAME DEVELOPER
            </span>
          </div>

          <span className="section-kicker">02 / THE DEVELOPER</span>
          <h2>SUDAIS <span>KHAN.</span></h2>

          <p className="developer-role">
            BS Artificial Intelligence Student
          </p>

          <p>
            I'm Sudais Khan, an Artificial Intelligence student
            and the developer of Metro Rush. I created this project
            as part of my journey into programming, interactive
            experiences and 3D web development.
          </p>

          <div className="developer-facts">
            <span><FaGraduationCap /> BS Artificial Intelligence</span>
            <span><FaCode /> Web & 3D Development</span>
            <span><FaGamepad /> Game Development</span>
          </div>

          <a
            className="about-github-link"
            href="https://github.com/sudaiskhan-450"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> EXPLORE MY GITHUB <FaExternalLinkAlt />
          </a>
        </article>

      </section>

      <section className="about-tech-section">
        <span className="section-kicker">03 / UNDER THE HOOD</span>
        <h2>POWERED BY <span>TECHNOLOGY.</span></h2>
        <p>
          Built using modern web technologies and real-time 3D rendering.
        </p>

        <div className="about-tech-list">
          {technologies.map((item, index) => (
            <div className="about-tech-item" key={item}>
              <span>0{index + 1}</span>
              <strong>{item}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="about-bottom">
        <div>
          <FaRocket />
          <h2>THE JOURNEY CONTINUES.</h2>
          <p>More ideas. More development. More adventures.</p>
        </div>

        <Link to="/game" className="about-primary-link">
          START RUNNING <FaArrowRight />
        </Link>
      </section>

    </main>
  )
}

export default About
