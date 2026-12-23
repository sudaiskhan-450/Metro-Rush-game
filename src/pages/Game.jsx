import { Link } from 'react-router-dom'
import GameCanvas from '../components/game/GameCanvas'
import GameHUD from '../components/ui/GameHUD'
import StartScreen from '../components/ui/StartScreen'
import PauseMenu from '../components/ui/PauseMenu'
import GameOver from '../components/ui/GameOver'
import { FaArrowLeft } from 'react-icons/fa6'

function Game() {
  return (
    <main className="game-page">
      <Link to="/" className="game-back-link">
        <FaArrowLeft /> BACK TO WEBSITE
      </Link>

      <div className="game-stage">
        <GameCanvas />
        <GameHUD />
        <StartScreen />
        <PauseMenu />
        <GameOver />
      </div>
    </main>
  )
}

export default Game
