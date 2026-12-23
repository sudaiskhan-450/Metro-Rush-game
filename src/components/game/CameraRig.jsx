import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useGame } from '../../context/GameContext'

function CameraRig() {
  const { camera } = useThree()
  const { status } = useGame()

  const targetPosition = useRef(new THREE.Vector3(0, 7, 15))
  const lookTarget = useRef(new THREE.Vector3(0, 1.3, -10))
  const currentLook = useRef(new THREE.Vector3(0, 1.3, -10))

  useFrame((_, delta) => {
    if (status !== 'playing') return

    const dt = Math.min(delta, 0.05)

    const player = camera.parent?.getObjectByName('metro-player')

    const playerX = player ? player.position.x : 0
    const playerY = player ? player.position.y : 0

    // Camera gently follows lane changes.
    targetPosition.current.set(
      playerX * 0.22,
      7 + playerY * 0.12,
      15
    )

    // Look slightly ahead of the player.
    lookTarget.current.set(
      playerX * 0.12,
      1.3 + playerY * 0.2,
      -10
    )

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      targetPosition.current.x,
      2.8,
      dt
    )

    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      targetPosition.current.y,
      2.5,
      dt
    )

    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      targetPosition.current.z,
      3,
      dt
    )

    currentLook.current.lerp(lookTarget.current, 1 - Math.exp(-3 * dt))

    camera.lookAt(currentLook.current)
  })

  return null
}

export default CameraRig
