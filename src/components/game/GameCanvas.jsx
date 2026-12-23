import { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

import Track from './Track'
import Environment from './Environment'
import SceneLighting from './SceneLighting'
import StationDetails from './StationDetails'
import Player from './Player'
import Obstacle from './Obstacle'
import Coin from './Coin'
import Train from './Train'
import CameraRig from './CameraRig'
import MobileControls from './MobileControls'

import { useGame } from '../../context/GameContext'

function ScoreTimer() {
  const distance = useRef(0)
  const updateTimer = useRef(0)

  const {
    status,
    setScore,
    bonusScore,
    speed,
    setSpeed,
    runId
  } = useGame()

  useEffect(() => {
    distance.current = 0
    updateTimer.current = 0
    setScore(0)
    setSpeed(18)
  }, [runId, setScore, setSpeed])

  useFrame((_, delta) => {
    if (status !== 'playing') return

    const dt = Math.min(delta, 0.05)

    distance.current += speed * dt
    updateTimer.current += dt

    // Update score twice per second instead of every frame.
    if (updateTimer.current >= 0.5) {
      updateTimer.current = 0

      setScore(Math.floor(distance.current) + bonusScore)

      const nextSpeed = Math.min(
        18 + Math.floor(distance.current / 400) * 2,
        42
      )

      if (nextSpeed !== speed) {
        setSpeed(nextSpeed)
      }
    }
  })

  return null
}

function GameCanvas() {
  const playerData = useRef({
    x: 0,
    y: 0,
    sliding: false
  })

  return (
    <div
      className="metro-game-canvas-wrapper"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        touchAction: 'none'
      }}
    >
    <Canvas
      shadows={false}
      dpr={[0.8, 1.25]}
      camera={{
        position: [0, 7, 15],
        fov: 55,
        near: 0.1,
        far: 200
      }}
      gl={{
        antialias: false,
        powerPreference: 'high-performance',
        alpha: false,
        stencil: false,
        depth: true
      }}
    >
      <CameraRig />
      <SceneLighting />
      <Environment />
      <StationDetails />
      <Track />

      <Player playerData={playerData} />
      <Obstacle playerData={playerData} />
      <Train playerData={playerData} />
      <Coin playerData={playerData} />

      <ScoreTimer />
    </Canvas>
    <MobileControls />
    </div>
  )
}

export default GameCanvas




