import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGame } from '../../context/GameContext'

function Track() {
  const sleepersRef = useRef()
  const { status, speed } = useGame()

  useEffect(() => {
    if (!sleepersRef.current) return

    const dummy = new THREE.Object3D()
    let index = 0

    for (const lane of [-3, 0, 3]) {
      for (let i = 0; i < 40; i++) {
        dummy.position.set(lane, -0.02, -i * 5)
        dummy.rotation.set(0, 0, 0)
        dummy.updateMatrix()

        sleepersRef.current.setMatrixAt(index, dummy.matrix)
        index++
      }
    }

    sleepersRef.current.instanceMatrix.needsUpdate = true
  }, [])

  useFrame((_, delta) => {
    if (!sleepersRef.current || status !== 'playing') return

    sleepersRef.current.position.z += speed * Math.min(delta, 0.05)

    if (sleepersRef.current.position.z >= 5) {
      sleepersRef.current.position.z -= 5
    }
  })

  return (
    <group>
      {/* Main railway foundation */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.1, -50]}
      >
        <planeGeometry args={[12, 200]} />
        <meshStandardMaterial
          color="#303942"
          roughness={1}
        />
      </mesh>

      {/* Three lanes with steel rails */}
      {[-3, 0, 3].map(lane => (
        <group key={lane} position={[lane, 0, 0]}>
          {[-0.7, 0.7].map(offset => (
            <mesh
              key={offset}
              position={[offset, 0.05, -50]}
            >
              <boxGeometry args={[0.13, 0.15, 200]} />
              <meshStandardMaterial
                color="#aeb8c2"
                metalness={0.75}
                roughness={0.3}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Grey concrete railway sleepers */}
      <instancedMesh
        ref={sleepersRef}
        args={[
          new THREE.BoxGeometry(2.2, 0.10, 0.28),
          new THREE.MeshStandardMaterial({
            color: '#697783',
            roughness: 0.95
          }),
          120
        ]}
      />
    </group>
  )
}

export default Track
