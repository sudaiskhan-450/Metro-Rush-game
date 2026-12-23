import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGame } from '../../context/GameContext'

const LANES = [-3, 0, 3]
const COIN_COUNT = 18
const PARTICLE_COUNT = 12

function Coin({ playerData }) {
  const coinsRef = useRef()
  const particlesRef = useRef()

  const dummy = useRef(new THREE.Object3D())
  const audioRef = useRef(null)

  const particles = useRef(
    Array.from({ length: PARTICLE_COUNT }, () => ({
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      life: 0
    }))
  )

  const positions = useRef(
    Array.from({ length: COIN_COUNT }, (_, i) => ({
      x: LANES[i % 3],
      z: -25 - i * 5,
      visible: true,
      rotation: 0
    }))
  )

  const { status, setCoins, speed, runId } = useGame()

  function playCoinSound() {
    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext

      if (!AudioContextClass) return

      if (!audioRef.current) {
        audioRef.current = new AudioContextClass()
      }

      const audio = audioRef.current

      const play = () => {
        const oscillator = audio.createOscillator()
        const gain = audio.createGain()

        oscillator.type = 'sine'
        oscillator.frequency.setValueAtTime(880, audio.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(
          1320,
          audio.currentTime + 0.09
        )

        gain.gain.setValueAtTime(0.12, audio.currentTime)
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          audio.currentTime + 0.13
        )

        oscillator.connect(gain)
        gain.connect(audio.destination)

        oscillator.start()
        oscillator.stop(audio.currentTime + 0.14)
      }

      if (audio.state === 'suspended') {
        audio.resume().then(play).catch(() => {})
      } else {
        play()
      }
    } catch {
      // Sound is optional; gameplay continues if audio is unavailable.
    }
  }

  function spawnBurst(x, y, z) {
    particles.current.forEach((particle, i) => {
      const angle = (i / PARTICLE_COUNT) * Math.PI * 2
      const upward = i % 2 === 0 ? 1.8 : 2.8

      particle.x = x
      particle.y = y
      particle.z = z

      particle.vx = Math.cos(angle) * 2.8
      particle.vy = upward
      particle.vz = Math.sin(angle) * 2.8

      particle.life = 0.42
    })
  }

  function updateCoinMatrices() {
    if (!coinsRef.current) return

    const object = dummy.current

    positions.current.forEach((coin, i) => {
      object.position.set(
        coin.x,
        coin.visible ? 1.2 : -100,
        coin.z
      )

      object.rotation.set(0, coin.rotation, 0)
      object.scale.setScalar(coin.visible ? 1 : 0)

      object.updateMatrix()
      coinsRef.current.setMatrixAt(i, object.matrix)
    })

    coinsRef.current.instanceMatrix.needsUpdate = true
  }

  useEffect(() => {
    positions.current.forEach((coin, i) => {
      coin.x = LANES[i % 3]
      coin.z = -25 - i * 5
      coin.visible = true
      coin.rotation = 0
    })

    particles.current.forEach(particle => {
      particle.life = 0
    })

    updateCoinMatrices()
  }, [status, runId])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)

    // Update particle burst animation.
    if (particlesRef.current) {
      particles.current.forEach((particle, i) => {
        if (particle.life > 0) {
          particle.life -= dt

          particle.x += particle.vx * dt
          particle.y += particle.vy * dt
          particle.z += particle.vz * dt

          particle.vy -= 6 * dt
        }

        const visible = particle.life > 0

        dummy.current.position.set(
          particle.x,
          visible ? particle.y : -100,
          particle.z
        )

        dummy.current.scale.setScalar(
          visible ? particle.life * 0.16 : 0
        )

        dummy.current.updateMatrix()
        particlesRef.current.setMatrixAt(i, dummy.current.matrix)
      })

      particlesRef.current.instanceMatrix.needsUpdate = true
    }

    if (!coinsRef.current || status !== 'playing') return

    let collected = 0
    let burstPosition = null

    positions.current.forEach(coin => {
      coin.z += speed * dt
      coin.rotation += 3 * dt

      const sameLane =
        Math.abs(coin.x - playerData.current.x) < 0.9

      const nearPlayer =
        Math.abs(coin.z - 5) < 1.1

      if (coin.visible && sameLane && nearPlayer) {
        coin.visible = false
        collected++

        burstPosition = {
          x: coin.x,
          y: 1.2,
          z: coin.z
        }
      }

      if (coin.z > 12) {
        coin.z -= 110
        coin.x = LANES[
          Math.floor(Math.random() * LANES.length)
        ]
        coin.visible = true
      }
    })

    updateCoinMatrices()

    if (collected > 0) {
      setCoins(prev => prev + collected)

      if (burstPosition) {
        spawnBurst(
          burstPosition.x,
          burstPosition.y,
          burstPosition.z
        )
      }

      playCoinSound()
    }
  })

  return (
    <>
      <instancedMesh
        ref={coinsRef}
        args={[
          new THREE.CylinderGeometry(0.4, 0.4, 0.12, 12),
          new THREE.MeshBasicMaterial({
            color: '#ffcf33'
          }),
          COIN_COUNT
        ]}
        frustumCulled={false}
      />

      <instancedMesh
        ref={particlesRef}
        args={[
          new THREE.SphereGeometry(1, 6, 6),
          new THREE.MeshBasicMaterial({
            color: '#ffd84d',
            toneMapped: false
          }),
          PARTICLE_COUNT
        ]}
        frustumCulled={false}
      />
    </>
  )
}

export default Coin
