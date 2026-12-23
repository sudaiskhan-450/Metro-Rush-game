function StationDetails() {
  const lampPositions = [-18, -43, -68, -93]

  return (
    <group>
      {/* Raised side platforms */}
      {[-1, 1].map(side => (
        <group key={side}>
          <mesh position={[side * 5.1, -0.12, -45]}>
            <boxGeometry args={[1.7, 0.25, 115]} />
            <meshStandardMaterial color="#374151" roughness={0.9} />
          </mesh>

          {/* Yellow platform safety line */}
          <mesh position={[side * 4.35, 0.025, -45]}>
            <boxGeometry args={[0.09, 0.035, 115]} />
            <meshStandardMaterial
              color="#facc15"
              emissive="#facc15"
              emissiveIntensity={0.12}
            />
          </mesh>

          {/* Platform support pillars */}
          {lampPositions.map((z, i) => (
            <group key={i} position={[side * 5.35, 0, z]}>
              <mesh position={[0, 2.3, 0]}>
                <boxGeometry args={[0.22, 4.6, 0.22]} />
                <meshStandardMaterial color="#64748b" metalness={0.55} roughness={0.5} />
              </mesh>

              <mesh position={[0, 4.65, 0]}>
                <boxGeometry args={[0.75, 0.12, 0.5]} />
                <meshStandardMaterial color="#334155" metalness={0.5} />
              </mesh>

              <mesh position={[0, 4.55, 0]}>
                <boxGeometry args={[0.55, 0.035, 0.32]} />
                <meshStandardMaterial
                  color="#a5f3fc"
                  emissive="#67e8f9"
                  emissiveIntensity={1.2}
                />
              </mesh>
            </group>
          ))}

          {/* Metro information boards */}
          {[-28, -78].map((z, i) => (
            <group key={i} position={[side * 5.25, 3.1, z]}>
              <mesh>
                <boxGeometry args={[0.18, 1.05, 2.8]} />
                <meshStandardMaterial color="#0f172a" metalness={0.4} roughness={0.4} />
              </mesh>
              <mesh position={[-side * 0.105, 0, 0]}>
                <boxGeometry args={[0.035, 0.72, 2.35]} />
                <meshStandardMaterial
                  color="#075985"
                  emissive="#0284c7"
                  emissiveIntensity={0.65}
                />
              </mesh>
              <mesh position={[-side * 0.13, -0.42, 0]}>
                <boxGeometry args={[0.04, 0.055, 2.5]} />
                <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={0.4} />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Distant overhead station gantry */}
      <group position={[0, 6.2, -55]}>
        <mesh>
          <boxGeometry args={[11.5, 0.22, 0.35]} />
          <meshStandardMaterial color="#475569" metalness={0.65} roughness={0.4} />
        </mesh>
        {[-5.3, 5.3].map(x => (
          <mesh key={x} position={[x, -2.9, 0]}>
            <boxGeometry args={[0.18, 5.8, 0.18]} />
            <meshStandardMaterial color="#64748b" metalness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, -0.65, 0.22]}>
          <boxGeometry args={[3.5, 0.85, 0.12]} />
          <meshStandardMaterial
            color="#0c4a6e"
            emissive="#0369a1"
            emissiveIntensity={0.5}
          />
        </mesh>
        <mesh position={[0, -0.65, 0.3]}>
          <boxGeometry args={[2.8, 0.08, 0.025]} />
          <meshStandardMaterial color="#67e8f9" emissive="#67e8f9" emissiveIntensity={1} />
        </mesh>
      </group>


    </group>
  )
}

export default StationDetails

