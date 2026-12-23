function SceneLighting() {
  return (
    <>
      <color attach="background" args={['#8299ad']} />
      <fog attach="fog" args={['#8299ad', 38, 125]} />

      <ambientLight intensity={0.75} />

      <hemisphereLight
        skyColor="#dbeafe"
        groundColor="#263449"
        intensity={0.8}
      />

      <directionalLight
        position={[0, 16, 8]}
        intensity={1.4}
        color="#e0f2fe"
      />

      {/* Station atmosphere without multiple expensive point lights */}
      <directionalLight
        position={[-5, 7, -25]}
        intensity={0.45}
        color="#38bdf8"
      />

      <directionalLight
        position={[5, 6, -65]}
        intensity={0.35}
        color="#7dd3fc"
      />
    </>
  )
}

export default SceneLighting
