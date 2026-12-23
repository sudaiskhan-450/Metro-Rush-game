import { createContext, useContext, useState } from 'react'

const GameContext = createContext(null)

export function GameProvider({ children }) {
  const [score, setScore] = useState(0)
  const [coins, setCoins] = useState(0)
  const [bonusScore, setBonusScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const [status, setStatus] = useState('ready')
  const [speed, setSpeed] = useState(18)
  const [runId, setRunId] = useState(0)

  const startGame = () => {
    setScore(0)
    setCoins(0)
    setBonusScore(0)
    setSpeed(18)
    setRunId(prev => prev + 1)
    setStatus('playing')
  }

  const pauseGame = () => {
    setStatus(prev =>
      prev === 'playing' ? 'paused' : prev === 'paused' ? 'playing' : prev
    )
  }

  const addBonus = amount => {
    setBonusScore(prev => prev + amount)
  }

  const gameOver = () => {
    setBestScore(prev => Math.max(prev, score))
    setStatus('over')
  }

  return (
    <GameContext.Provider value={{
      score, setScore,
      coins, setCoins,
      bonusScore, addBonus,
      bestScore,
      status, setStatus,
      speed, setSpeed,
      runId,
      startGame, pauseGame, gameOver
    }}>
      {children}
    </GameContext.Provider>
  )
}

export const useGame = () => useContext(GameContext)
