import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGame } from '../../context/GameContext'

const LANES = [-3, 0, 3]

function randomLane(previousLane) {
  const available = LANES.filter(lane => lane !== previousLane)
  return available[Math.floor(Math.random() * available.length)]
}

function configureObstacle(obstacle, previousLane) {
  const lane = randomLane(previousLane)
  const requiresSlide = Math.random() < 0.5

  obstacle.position.x = lane
  obstacle.userData.requiresSlide = requiresSlide
  obstacle.userData.passed = false

  if (obstacle.children[0]) obstacle.children[0].visible = requiresSlide
  if (obstacle.children[1]) obstacle.children[1].visible = !requiresSlide

  return lane
}

function OverheadBarrier() {
  return (
    <group>
      {/* Heavy overhead metal beam */}
      <mesh position={[0, 2.05, 0]} castShadow>
        <boxGeometry args={[2.35, 0.34, 0.7]} />
        <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.3} />
      </mesh>

      {/* Yellow and black warning panels */}
      {[-0.85, -0.3, 0.3, 0.85].map(x => (
        <mesh key={x} position={[x, 2.055, 0.365]} rotation={[0, 0, -0.45]}>
          <boxGeometry args={[0.22, 0.38, 0.025]} />
          <meshBasicMaterial color={x === -0.3 || x === 0.85 ? '#facc15' : '#111827'} />
        </mesh>
      ))}

      {/* Metal support legs */}
      {[-1.08, 1.08].map(x => (
        <group key={x} position={[x, 0.95, 0]}>
          <mesh position={[0, 0, 0]} castShadow>
            <boxGeometry args={[0.16, 1.9, 0.55]} />
            <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.85, 0]}>
            <boxGeometry args={[0.3, 0.12, 0.7]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} />
          </mesh>
        </group>
      ))}

      {/* Warning lamps */}
      {[-0.8, 0.8].map(x => (
        <mesh key={x} position={[x, 2.32, 0.05]}>
          <sphereGeometry args={[0.09, 10, 8]} />
          <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={1.5} />
        </mesh>
      ))}
    </group>
  )
}

function GroundBarrier() {
  return (
    <group>
      {/* Main barricade body */}
      <mesh position={[0, 0.75, 0]} castShadow>
        <boxGeometry args={[1.95, 1.15, 0.62]} />
        <meshStandardMaterial color="#dc2626" roughness={0.75} />
      </mesh>

      {/* Angled reflective yellow panels */}
      {[-0.68, 0, 0.68].map(x => (
        <mesh key={x} position={[x, 0.76, 0.32]} rotation={[0, 0, -0.38]}>
          <boxGeometry args={[0.23, 1.15, 0.045]} />
          <meshStandardMaterial
            color="#facc15"
            metalness={0.25}
            roughness={0.3}
            emissive="#f59e0b"
            emissiveIntensity={0.18}
          />
        </mesh>
      ))}

      {/* Top warning bar */}
      <mesh position={[0, 1.38, 0]}>
        <boxGeometry args={[2.05, 0.12, 0.68]} />
        <meshStandardMaterial color="#facc15" metalness={0.2} />
      </mesh>

      {/* Feet */}
      {[-0.72, 0.72].map(x => (
        <mesh key={x} position={[x, 0.08, 0]}>
          <boxGeometry args={[0.5, 0.16, 0.9]} />
          <meshStandardMaterial color="#1e293b" metalness={0.65} />
        </mesh>
      ))}

      {/* Warning lights */}
      {[-0.75, 0.75].map(x => (
        <mesh key={x} position={[x, 1.48, 0]}>
          <sphereGeometry args={[0.095, 10, 8]} />
          <meshStandardMaterial color="#fef08a" emissive="#facc15" emissiveIntensity={1.8} />
        </mesh>
      ))}
    </group>
  )
}

function Obstacle({ playerData }) {
  const obstacles = useRef()
  const hit = useRef(false)

  const { status, gameOver, speed, addBonus } = useGame()

  useEffect(() => {
    if (status !== 'playing' || !obstacles.current) return

    hit.current = false
    let previousLane = 0

    obstacles.current.children.forEach((obstacle, i) => {
      obstacle.position.z = -45 - i * 32
      previousLane = configureObstacle(obstacle, previousLane)
    })
  }, [status])

  useFrame((_, delta) => {
    if (!obstacles.current || status !== 'playing') return

    obstacles.current.children.forEach(obstacle => {
      obstacle.position.z += speed * Math.min(delta, 0.05)

      const sameLane =
        Math.abs(obstacle.position.x - playerData.current.x) < 1.15

      const nearPlayer =
        Math.abs(obstacle.position.z - 5) < 1.35

      const requiresSlide = obstacle.userData.requiresSlide

      const collision = requiresSlide
        ? !playerData.current.sliding
        : playerData.current.y < 1.45

      if (sameLane && nearPlayer && collision && !hit.current) {
        hit.current = true
        gameOver()
      }

      if (obstacle.position.z > 7 && !obstacle.userData.passed) {
        obstacle.userData.passed = true
        addBonus(25)
      }

      if (obstacle.position.z > 12) {
        const previousLane = obstacle.position.x
        obstacle.position.z -= 160
        configureObstacle(obstacle, previousLane)
      }
    })
  })

  return (
    <group ref={obstacles}>
      {Array.from({ length: 4 }).map((_, i) => (
        <group
          key={i}
          position={[LANES[i % 3], 0, -45 - i * 32]}
          userData={{ requiresSlide: i % 2 === 0 }}
        >
          <group visible={i % 2 === 0}>
            <OverheadBarrier />
          </group>

          <group visible={i % 2 !== 0}>
            <GroundBarrier />
          </group>
        </group>
      ))}
    </group>
  )
}

export default Obstacle
