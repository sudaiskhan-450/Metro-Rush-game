import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGame } from '../../context/GameContext'

const LANES = [-3, 0, 3]

function getRandomLane(previousLane) {
  const available = LANES.filter(lane => lane !== previousLane)
  return available[Math.floor(Math.random() * available.length)]
}

function TrainModel() {
  return (
    <group>
      {/* Main metallic train body */}
      <mesh position={[0, 2, 0]} castShadow>
        <boxGeometry args={[2.4, 4, 12]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Blue upper body stripe */}
      <mesh position={[0, 3.65, 0]}>
        <boxGeometry args={[2.43, 0.55, 11.9]} />
        <meshStandardMaterial color="#075985" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Lower dark bumper */}
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[2.48, 0.4, 11.9]} />
        <meshStandardMaterial color="#1e293b" metalness={0.65} roughness={0.4} />
      </mesh>

      {/* Front windshield */}
      <mesh position={[0, 3.05, 6.055]}>
        <boxGeometry args={[1.85, 1.3, 0.08]} />
        <meshStandardMaterial color="#082f49" metalness={0.5} roughness={0.15} />
      </mesh>

      {/* Windshield reflections */}
      <mesh position={[-0.48, 3.08, 6.105]}>
        <boxGeometry args={[0.045, 1.05, 0.015]} />
        <meshBasicMaterial color="#bae6fd" />
      </mesh>

      {/* Front destination display */}
      <mesh position={[0, 3.83, 6.07]}>
        <boxGeometry args={[1.3, 0.3, 0.06]} />
        <meshBasicMaterial color="#020617" />
      </mesh>

      <mesh position={[0, 3.84, 6.11]}>
        <boxGeometry args={[0.9, 0.055, 0.02]} />
        <meshBasicMaterial color="#67e8f9" />
      </mesh>

      {/* Front lights */}
      {[-0.85, 0.85].map(x => (
        <group key={x} position={[x, 0.85, 6.12]}>
          <mesh>
            <boxGeometry args={[0.38, 0.28, 0.08]} />
            <meshStandardMaterial color="#f8fafc" emissive="#e0f2fe" emissiveIntensity={2} />
          </mesh>
          <mesh position={[0, -0.22, 0]}>
            <boxGeometry args={[0.34, 0.06, 0.08]} />
            <meshBasicMaterial color="#ef4444" />
          </mesh>
        </group>
      ))}

      {/* Front center panel */}
      <mesh position={[0, 1.45, 6.07]}>
        <boxGeometry args={[0.8, 0.55, 0.08]} />
        <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.35} />
      </mesh>

      {/* Front bumper line */}
      <mesh position={[0, 0.48, 6.09]}>
        <boxGeometry args={[2.25, 0.09, 0.08]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* Side windows */}
      {[-1, 1].map(side => (
        <group key={side}>
          {[-4.3, -2.4, -0.5, 1.4, 3.3].map(z => (
            <mesh key={z} position={[side * 1.215, 2.85, z]}>
              <boxGeometry args={[0.045, 1.05, 1.35]} />
              <meshStandardMaterial
                color="#082f49"
                metalness={0.45}
                roughness={0.2}
                emissive="#0c4a6e"
                emissiveIntensity={0.18}
              />
            </mesh>
          ))}

          {/* Passenger doors */}
          {[-3.35, 2.35].map(z => (
            <group key={z}>
              <mesh position={[side * 1.225, 1.9, z]}>
                <boxGeometry args={[0.055, 2.5, 1.15]} />
                <meshStandardMaterial color="#64748b" metalness={0.65} roughness={0.4} />
              </mesh>
              <mesh position={[side * 1.265, 2.45, z]}>
                <boxGeometry args={[0.035, 0.75, 0.9]} />
                <meshStandardMaterial color="#0c4a6e" metalness={0.5} roughness={0.2} />
              </mesh>
              <mesh position={[side * 1.27, 1.2, z]}>
                <boxGeometry args={[0.04, 0.08, 0.65]} />
                <meshBasicMaterial color="#facc15" />
              </mesh>
            </group>
          ))}

          {/* Side blue accent stripe */}
          <mesh position={[side * 1.225, 1.05, 0]}>
            <boxGeometry args={[0.045, 0.16, 11.8]} />
            <meshBasicMaterial color="#0284c7" />
          </mesh>

          {/* Side lower panel */}
          <mesh position={[side * 1.21, 0.65, 0]}>
            <boxGeometry args={[0.06, 0.12, 11.5]} />
            <meshStandardMaterial color="#475569" metalness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Roof */}
      <mesh position={[0, 4.08, 0]}>
        <boxGeometry args={[2.3, 0.2, 11.8]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.65} roughness={0.4} />
      </mesh>

      {/* Roof equipment */}
      {[-2.5, 2.5].map(z => (
        <mesh key={z} position={[0, 4.24, z]}>
          <boxGeometry args={[1.15, 0.12, 1.1]} />
          <meshStandardMaterial color="#475569" metalness={0.7} />
        </mesh>
      ))}

      {/* Wheels and bogies */}
      {[-4, 4].map(z => (
        <group key={z}>
          <mesh position={[0, 0.05, z]}>
            <boxGeometry args={[2.1, 0.18, 1.4]} />
            <meshStandardMaterial color="#1e293b" metalness={0.6} />
          </mesh>
          {[-1, 1].map(side => (
            <mesh key={side} position={[side * 1.05, 0.02, z]}>
              <cylinderGeometry args={[0.27, 0.27, 0.16, 12]} />
              <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.35} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

function Train({ playerData }) {
  const trainsRef = useRef()
  const hit = useRef(false)

  const { status, gameOver, speed } = useGame()

  useEffect(() => {
    if (status !== 'playing' || !trainsRef.current) return

    hit.current = false

    trainsRef.current.children.forEach((train, i) => {
      train.position.x = LANES[i]
      train.position.z = -120 - i * 120
    })
  }, [status])

  useFrame((_, delta) => {
    if (!trainsRef.current || status !== 'playing') return

    trainsRef.current.children.forEach(train => {
      train.position.z += speed * Math.min(delta, 0.05)

      const sameLane =
        Math.abs(train.position.x - playerData.current.x) < 1.35

      const nearPlayer =
        Math.abs(train.position.z - 5) < 7

      if (sameLane && nearPlayer && !hit.current) {
        hit.current = true
        gameOver()
      }

      if (train.position.z > 20) {
        const previousLane = train.position.x
        train.position.z -= 300
        train.position.x = getRandomLane(previousLane)
      }
    })
  })

  return (
    <group ref={trainsRef}>
      {Array.from({ length: 3 }).map((_, i) => (
        <group key={i} position={[LANES[i], 0, -120 - i * 120]}>
          <TrainModel />
        </group>
      ))}
    </group>
  )
}

export default Train
