import { Link } from 'react-router-dom'
import { FaArrowLeft, FaArrowRight, FaArrowUp, FaArrowDown, FaHandPointer, FaKeyboard } from 'react-icons/fa6'

function HowToPlay() {
  const controls = [
    { icon: <FaArrowLeft />, key: 'A / ←', title: 'MOVE LEFT', description: 'Move your runner to the left lane.' },
    { icon: <FaArrowRight />, key: 'D / →', title: 'MOVE RIGHT', description: 'Move your runner to the right lane.' },
    { icon: <FaArrowUp />, key: 'W / ↑ / SPACE', title: 'JUMP', description: 'Jump over ground obstacles.' },
    { icon: <FaArrowDown />, key: 'S / ↓', title: 'SLIDE', description: 'Slide under overhead barriers.' }
  ]

  return (
    <main className="content-page">
      <section className="page-hero">
        <span className="section-kicker">LEARN THE MOVES</span>
        <h1>HOW TO <span>PLAY</span></h1>
        <p>Learn the controls before you hit the tracks.</p>
      </section>

      <section className="controls-section">
        <div className="controls-heading">
          <FaKeyboard />
          <div><h2>KEYBOARD CONTROLS</h2><p>For desktop and laptop players</p></div>
        </div>

        <div className="controls-grid">
          {controls.map(item => (
            <article className="control-card" key={item.title}>
              <div className="control-icon">{item.icon}</div>
              <div className="control-key">{item.key}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mobile-instructions">
          <FaHandPointer />
          <div>
            <h3>PLAYING ON MOBILE?</h3>
            <p>Mobile touch buttons and swipe controls are being added in the next gameplay update.</p>
          </div>
        </div>
      </section>

      <section className="tips-section">
        <span className="section-kicker">RUN SMART</span>
        <h2>QUICK SURVIVAL TIPS</h2>
        <ul>
          <li>Watch the tracks ahead and plan your lane changes.</li>
          <li>Jump over ground obstacles.</li>
          <li>Slide under overhead barriers.</li>
          <li>Collect coins whenever it is safe.</li>
          <li>Do not stay focused on just one lane.</li>
        </ul>
      </section>

      <div className="center-action">
        <Link to="/game" className="primary-button">GOT IT — LET'S PLAY ↗</Link>
      </div>
    </main>
  )
}

export default HowToPlay
