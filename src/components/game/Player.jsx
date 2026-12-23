import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGame } from '../../context/GameContext'

function Player({ playerData }) {
  const root = useRef()
  const torso = useRef()
  const head = useRef()
  const leftArm = useRef()
  const rightArm = useRef()
  const leftLeg = useRef()
  const rightLeg = useRef()

  const targetX = useRef(0)
  const jumpY = useRef(0)
  const velocity = useRef(0)
  const slideTime = useRef(0)
  const runTime = useRef(0)
  const landingImpact = useRef(0)

  const { status, runId } = useGame()

  useEffect(() => {
    targetX.current = 0
    jumpY.current = 0
    velocity.current = 0
    slideTime.current = 0
    runTime.current = 0
    landingImpact.current = 0

    if (root.current) {
      root.current.position.set(0, 0, 5)
      root.current.rotation.set(0, Math.PI, 0)
      root.current.scale.set(1, 1, 1)
    }

    playerData.current.x = 0
    playerData.current.y = 0
    playerData.current.sliding = false
  }, [status, runId, playerData])

  useEffect(() => {
    const handleKeyDown = e => {
      if (status !== 'playing' || e.repeat) return

      const key = e.key.toLowerCase()

      if (
        key === 'arrowleft' || key === 'a'
      ) {
        targetX.current = Math.max(-3, targetX.current - 3)
      }

      if (
        key === 'arrowright' || key === 'd'
      ) {
        targetX.current = Math.min(3, targetX.current + 3)
      }

      if (
        e.code === 'Space' ||
        key === 'arrowup' ||
        key === 'w'
      ) {
        e.preventDefault()

        if (jumpY.current === 0 && slideTime.current <= 0) {
          velocity.current = 10
        }
      }

      if (key === 'arrowdown' || key === 's') {
        e.preventDefault()

        if (jumpY.current === 0) {
          slideTime.current = 0.95
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [status])

  // Mobile buttons and swipe controls.
  useEffect(() => {
    const handleMobileControl = (event) => {
      if (status !== 'playing') return

      const action = event.detail?.action

      if (action === 'left') {
        targetX.current = Math.max(-3, targetX.current - 3)
      }

      if (action === 'right') {
        targetX.current = Math.min(3, targetX.current + 3)
      }

      if (action === 'jump') {
        if (jumpY.current === 0 && slideTime.current <= 0) {
          velocity.current = 10
        }
      }

      if (action === 'slide') {
        if (jumpY.current === 0) {
          slideTime.current = 0.95
        }
      }
    }

    window.addEventListener('metro:control', handleMobileControl)
    return () => window.removeEventListener('metro:control', handleMobileControl)
  }, [status])
  useFrame((_, delta) => {
    if (!root.current || status !== 'playing') return

    const dt = Math.min(delta, 0.05)

    root.current.position.x = THREE.MathUtils.damp(
      root.current.position.x,
      targetX.current,
      14,
      dt
    )

    // Smooth body lean during lane changes.
    const laneDifference = targetX.current - root.current.position.x

    root.current.rotation.z = THREE.MathUtils.damp(
      root.current.rotation.z,
      THREE.MathUtils.clamp(-laneDifference * 0.12, -0.22, 0.22),
      9,
      dt
    )

    // Jump physics.
    const wasAirborne = jumpY.current > 0
    velocity.current -= 24 * dt
    jumpY.current += velocity.current * dt

    if (jumpY.current < 0) {
      jumpY.current = 0
      velocity.current = 0
    }

    // Landing impact animation.
    if (wasAirborne && jumpY.current === 0) {
      landingImpact.current = 1
    }

    landingImpact.current = Math.max(
      0,
      landingImpact.current - dt * 4.5
    )

    const impact = landingImpact.current

    // Slide timer.
    slideTime.current = Math.max(0, slideTime.current - dt)

    const sliding =
      slideTime.current > 0 && jumpY.current === 0

    root.current.position.y = jumpY.current

    // Small squash when landing, then smoothly recover.
    root.current.scale.y = THREE.MathUtils.damp(
      root.current.scale.y,
      1 - impact * 0.14,
      18,
      dt
    )

    root.current.scale.x = THREE.MathUtils.damp(
      root.current.scale.x,
      1 + impact * 0.07,
      18,
      dt
    )

    root.current.scale.z = THREE.MathUtils.damp(
      root.current.scale.z,
      1 + impact * 0.07,
      18,
      dt
    )

    runTime.current += dt * 12

    const swing = Math.sin(runTime.current)
    const bounce = Math.abs(swing) * 0.045

    // Torso lowers and leans forward during slide.
    if (torso.current) {
      const targetHeight = sliding ? 0.83 : 1.2

      torso.current.position.y = THREE.MathUtils.damp(
        torso.current.position.y,
        targetHeight + (sliding ? 0 : bounce),
        15,
        dt
      )

      torso.current.rotation.x = THREE.MathUtils.damp(
        torso.current.rotation.x,
        sliding ? -0.95 : Math.sin(runTime.current * 0.5) * 0.025,
        15,
        dt
      )

      torso.current.scale.y = THREE.MathUtils.damp(
        torso.current.scale.y,
        sliding ? 0.78 : 1,
        15,
        dt
      )
    }

    // Head lowers with the torso.
    if (head.current) {
      head.current.position.y = THREE.MathUtils.damp(
        head.current.position.y,
        sliding ? 1.42 : 2.05,
        15,
        dt
      )

      head.current.rotation.x = sliding
        ? -0.15
        : Math.sin(runTime.current * 2) * 0.025
    }

    // Knees bend during crouching.
    if (leftLeg.current && rightLeg.current) {
      leftLeg.current.rotation.x = THREE.MathUtils.damp(
        leftLeg.current.rotation.x,
        sliding ? -1.05 : swing * 0.75,
        15,
        dt
      )

      rightLeg.current.rotation.x = THREE.MathUtils.damp(
        rightLeg.current.rotation.x,
        sliding ? -1.05 : -swing * 0.75,
        15,
        dt
      )
    }

    // Arms move back during sliding.
    if (leftArm.current && rightArm.current) {
      leftArm.current.rotation.x = THREE.MathUtils.damp(
        leftArm.current.rotation.x,
        sliding ? -1.1 : -swing * 0.8,
        15,
        dt
      )

      rightArm.current.rotation.x = THREE.MathUtils.damp(
        rightArm.current.rotation.x,
        sliding ? -1.1 : swing * 0.8,
        15,
        dt
      )
    }

    playerData.current.x = root.current.position.x
    playerData.current.y = jumpY.current
    playerData.current.sliding = sliding
  })

  return (
    <group ref={root} name="metro-player" position={[0, 0, 5]} rotation={[0, Math.PI, 0]}>

      {/* Backpack */}
      <mesh position={[0, 1.2, -0.38]}>
        <boxGeometry args={[0.65, 0.8, 0.3]} />
        <meshStandardMaterial color="#172554" roughness={0.8} />
      </mesh>

      {/* Backpack front details */}
      <mesh position={[0, 1.18, -0.545]}>
        <boxGeometry args={[0.42, 0.38, 0.035]} />
        <meshStandardMaterial color="#1e40af" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.91, -0.55]}>
        <boxGeometry args={[0.3, 0.035, 0.04]} />
        <meshStandardMaterial color="#facc15" metalness={0.3} />
      </mesh>

      {/* Torso */}
      <group ref={torso} position={[0, 1.2, 0]}>
        <mesh>
          <capsuleGeometry args={[0.39, 0.62, 8, 20]} />
          <meshStandardMaterial color="#dc2626" roughness={0.75} />
        </mesh>

        {/* Hoodie hood */}
        <mesh position={[0, 0.2, -0.32]} rotation={[0.15, 0, 0]}>
          <sphereGeometry args={[0.29, 20, 16]} />
          <meshStandardMaterial color="#991b1b" roughness={0.9} />
        </mesh>

        {/* Hoodie shoulder panels */}
        {[-1, 1].map(side => (
          <mesh key={side} position={[side * 0.29, 0.23, 0.16]} rotation={[0, 0, side * -0.18]}>
            <boxGeometry args={[0.13, 0.36, 0.08]} />
            <meshStandardMaterial color="#991b1b" roughness={0.8} />
          </mesh>
        ))}

        {/* Hoodie pocket */}
        <mesh position={[0, -0.23, 0.36]}>
          <boxGeometry args={[0.46, 0.22, 0.055]} />
          <meshStandardMaterial color="#991b1b" />
        </mesh>

        {/* Hoodie drawstrings */}
        {[-0.105, 0.105].map(x => (
          <mesh key={x} position={[x, 0.12, 0.375]}>
            <cylinderGeometry args={[0.012, 0.012, 0.22, 8]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        ))}

        {/* Zipper */}
        <mesh position={[0, 0, 0.395]}>
          <boxGeometry args={[0.025, 0.65, 0.018]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.5} />
        </mesh>

        {/* Chest logo */}
        <mesh position={[0.23, 0.17, 0.365]}>
          <boxGeometry args={[0.12, 0.12, 0.025]} />
          <meshStandardMaterial color="#facc15" metalness={0.15} />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 0.55, 0]}>
          <cylinderGeometry args={[0.14, 0.16, 0.25, 20]} />
          <meshStandardMaterial color="#c6865b" />
        </mesh>
      </group>

      {/* Head */}
      <group ref={head} position={[0, 2.05, 0]}>
        <mesh>
          <sphereGeometry args={[0.34, 32, 28]} />
          <meshStandardMaterial color="#d69a70" roughness={0.8} />
        </mesh>

        {/* Hair */}
        <mesh position={[0, 0.18, -0.03]}>
          <sphereGeometry args={[0.34, 24, 16]} />
          <meshStandardMaterial color="#171717" />
        </mesh>

        {/* Eyes */}
        {[-0.12, 0.12].map(x => (
          <group key={x}>
            <mesh position={[x, 0.015, 0.305]}>
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[x, 0.015, 0.345]}>
              <sphereGeometry args={[0.022, 12, 12]} />
              <meshStandardMaterial color="#171717" />
            </mesh>
          </group>
        ))}

        {/* Eyebrows */}
        {[-0.12, 0.12].map(x => (
          <mesh key={x} position={[x, 0.105, 0.31]}>
            <boxGeometry args={[0.095, 0.025, 0.025]} />
            <meshStandardMaterial color="#292524" />
          </mesh>
        ))}

        {/* Smile */}
        <mesh position={[0, -0.115, 0.323]}>
          <boxGeometry args={[0.11, 0.018, 0.018]} />
          <meshStandardMaterial color="#7f1d1d" />
        </mesh>

        {/* Cap */}
        <mesh position={[0, 0.32, -0.04]}>
          <sphereGeometry args={[0.35, 24, 16]} />
          <meshStandardMaterial color="#facc15" />
        </mesh>

        <mesh position={[0, 0.25, 0.27]}>
          <boxGeometry args={[0.55, 0.065, 0.3]} />
          <meshStandardMaterial color="#ca8a04" />
        </mesh>
      </group>

      {/* Arms */}
      {[leftArm, rightArm].map((ref, i) => (
        <group
          key={i}
          ref={ref}
          position={[i === 0 ? -0.49 : 0.49, 1.55, 0]}
        >
          <mesh position={[0, -0.27, 0]}>
            <capsuleGeometry args={[0.135, 0.48, 8, 16]} />
            <meshStandardMaterial color="#dc2626" />
          </mesh>

          <mesh position={[0, -0.65, 0.025]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#c6865b" />
          </mesh>
        </group>
      ))}

      {/* Legs */}
      {[leftLeg, rightLeg].map((ref, i) => (
        <group
          key={i}
          ref={ref}
          position={[i === 0 ? -0.23 : 0.23, 0.68, 0]}
        >
          <mesh position={[0, -0.27, 0]}>
            <capsuleGeometry args={[0.155, 0.48, 8, 16]} />
            <meshStandardMaterial color="#172554" roughness={0.9} />
          </mesh>

          <mesh position={[0, -0.61, 0.08]}>
            <boxGeometry args={[0.34, 0.09, 0.52]} />
            <meshStandardMaterial color="#64748b" />
          </mesh>

          {/* Shoe sole */}
          <mesh position={[0, -0.68, 0.08]}>
            <boxGeometry args={[0.36, 0.07, 0.55]} />
            <meshStandardMaterial color="#0f172a" roughness={0.95} />
          </mesh>

          {/* Shoe upper */}
          <mesh position={[0, -0.55, 0.06]}>
            <boxGeometry args={[0.32, 0.17, 0.48]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        </group>
      ))}

    </group>
  )
}

export default Player






