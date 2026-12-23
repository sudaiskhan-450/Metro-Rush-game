import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGame } from '../../context/GameContext'

function makeFacadeTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256

  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#526a80'
  ctx.fillRect(0, 0, 256, 256)

  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 4; col++) {
      const x = 12 + col * 62
      const y = 12 + row * 50

      ctx.fillStyle = '#182d40'
      ctx.fillRect(x, y, 46, 35)

      ctx.fillStyle = '#8fb8cf'
      ctx.fillRect(x + 3, y + 3, 40, 29)

      ctx.fillStyle = 'rgba(255,255,255,0.25)'
      ctx.fillRect(x + 5, y + 4, 5, 25)
    }
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.generateMipmaps = true
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.magFilter = THREE.LinearFilter

  return texture
}

function Environment() {
  const cityRef = useRef()
  const leftRef = useRef()
  const rightRef = useRef()

  const { status, speed } = useGame()

  const texture = useMemo(() => makeFacadeTexture(), [])

  const material = useMemo(
    () => new THREE.MeshBasicMaterial({ map: texture }),
    [texture]
  )

  const geometry = useMemo(
    () => new THREE.BoxGeometry(6, 1, 7),
    []
  )

  useEffect(() => {
    const dummy = new THREE.Object3D()

    ;[
      { ref: leftRef, x: -10 },
      { ref: rightRef, x: 10 }
    ].forEach(({ ref, x }) => {
      if (!ref.current) return

      for (let i = 0; i < 18; i++) {
        const height = 9 + ((i * 7) % 5) * 2.2

        dummy.position.set(
          x,
          height / 2 - 0.3,
          -i * 12.5
        )

        dummy.scale.set(1, height, 1)
        dummy.updateMatrix()

        ref.current.setMatrixAt(i, dummy.matrix)
      }

      ref.current.instanceMatrix.needsUpdate = true
      ref.current.computeBoundingSphere()
    })
  }, [])

  useFrame((_, delta) => {
    if (!cityRef.current || status !== 'playing') return

    cityRef.current.position.z += speed * 0.45 * Math.min(delta, 0.05)

    // Recycle after the complete 225-unit building layout.
    if (cityRef.current.position.z >= 225) {
      cityRef.current.position.z -= 225
    }
  })

  return (
    <>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.3, -85]}
      >
        <planeGeometry args={[220, 320]} />
        <meshBasicMaterial color="#414c57" />
      </mesh>

      <group ref={cityRef}>
        <instancedMesh
          ref={leftRef}
          args={[geometry, material, 18]}
          frustumCulled={false}
        />

        <instancedMesh
          ref={rightRef}
          args={[geometry, material, 18]}
          frustumCulled={false}
        />
      </group>
    </>
  )
}

export default Environment
