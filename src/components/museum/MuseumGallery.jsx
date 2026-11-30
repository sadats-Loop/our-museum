"use client";

const FRAME_POSITIONS = [-6.3, -4.2, -2.1, 0, 2.1, 4.2, 6.3];
const ARTWORK_COLORS = ["#8d5d55", "#b28b68", "#6f7770", "#a87582", "#8d7658", "#697b82", "#aa8c68"];

function Box({ position, size, color, roughness = 0.75, metalness = 0 }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
    </mesh>
  );
}

function GalleryFrame({ position, color, index }) {
  const width = 1.55;
  const height = 1.95;
  const rail = 0.12;

  return (
    <group position={position}>
      {/* Dark recessed backing and warm brass frame */}
      <Box position={[0, 0, 0]} size={[width + 0.12, height + 0.12, 0.16]} color="#34251f" />
      <Box position={[0, height / 2, 0.105]} size={[width + rail, rail, 0.12]} color="#b58b52" metalness={0.72} />
      <Box position={[0, -height / 2, 0.105]} size={[width + rail, rail, 0.12]} color="#b58b52" metalness={0.72} />
      <Box position={[-width / 2, 0, 0.105]} size={[rail, height, 0.12]} color="#b58b52" metalness={0.72} />
      <Box position={[width / 2, 0, 0.105]} size={[rail, height, 0.12]} color="#b58b52" metalness={0.72} />

      {/* Placeholder artwork: abstract composition, ready to be replaced by private photos */}
      <mesh position={[0, 0, 0.095]}>
        <planeGeometry args={[width - 0.2, height - 0.2]} />
        <meshStandardMaterial color={color} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.25, 0.105]}>
        <circleGeometry args={[0.34 + (index % 3) * 0.07, 48]} />
        <meshStandardMaterial color="#e5c99b" roughness={0.8} />
      </mesh>
      <mesh position={[0, -0.48, 0.11]} rotation={[0, 0, Math.PI / 4]}>
        <planeGeometry args={[0.72, 0.12]} />
        <meshStandardMaterial color="#f0dfc4" roughness={0.85} />
      </mesh>
      <Box position={[0, -height / 2 - 0.28, 0.12]} size={[0.8, 0.035, 0.035]} color="#c9a66d" metalness={0.55} />
    </group>
  );
}

function WallSconce({ position }) {
  return (
    <group position={position}>
      <Box position={[0, 0, 0]} size={[0.28, 0.42, 0.12]} color="#76563b" metalness={0.5} />
      <mesh position={[0, -0.02, 0.12]}>
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshStandardMaterial color="#ffe0a5" emissive="#ffbd69" emissiveIntensity={1.4} />
      </mesh>
      <pointLight position={[0, 0, 0.35]} color="#ffd39a" intensity={18} distance={4} />
    </group>
  );
}

function Column({ position }) {
  return (
    <group position={position}>
      <Box position={[0, 0.18, 0]} size={[1.05, 0.36, 1.05]} color="#a9957c" />
      <mesh position={[0, 2.15, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.34, 0.42, 3.6, 20]} />
        <meshStandardMaterial color="#d2c2aa" roughness={0.82} />
      </mesh>
      <Box position={[0, 3.98, 0]} size={[0.95, 0.24, 0.95]} color="#b7a58d" />
    </group>
  );
}

function Dedication() {
  return (
    <group position={[0, 2.35, -5.55]}>
      <Box position={[0, 0, 0]} size={[3.7, 1.5, 0.2]} color="#49362d" />
      <Box position={[0, 0, 0.12]} size={[3.48, 1.28, 0.06]} color="#d7c5a8" />
      <mesh position={[0, 0.25, 0.16]}>
        <planeGeometry args={[2.9, 0.08]} />
        <meshStandardMaterial color="#98734b" metalness={0.6} />
      </mesh>
      <mesh position={[0, -0.12, 0.165]}>
        <planeGeometry args={[2.5, 0.035]} />
        <meshStandardMaterial color="#98734b" metalness={0.6} />
      </mesh>
      <mesh position={[0, -0.43, 0.17]}>
        <circleGeometry args={[0.075, 32]} />
        <meshStandardMaterial color="#98734b" metalness={0.65} />
      </mesh>
    </group>
  );
}

function Pedestal({ position }) {
  return (
    <group position={position}>
      <Box position={[0, 0.55, 0]} size={[1.15, 1.1, 1.15]} color="#b6a48b" />
      <Box position={[0, 1.14, 0]} size={[1.35, 0.12, 1.35]} color="#d5c3a5" />
      <mesh position={[0, 1.42, 0]} castShadow>
        <dodecahedronGeometry args={[0.32, 1]} />
        <meshStandardMaterial color="#b58b52" metalness={0.65} roughness={0.28} />
      </mesh>
    </group>
  );
}

export default function MuseumGallery({ profile }) {
  return (
    <>
      <color attach="background" args={["#17120f"]} />
      <fog attach="fog" args={["#17120f", 17, 34]} />

      <ambientLight intensity={0.7} color="#f6e8d2" />
      <hemisphereLight args={["#f5dfbd", "#514033", 1.1]} />
      <directionalLight
        position={[-5, 9, 7]}
        intensity={2.1}
        color="#ffe3b8"
        castShadow={profile.shadows}
        shadow-mapSize={[profile.shadowMapSize, profile.shadowMapSize]}
      />
      <spotLight position={[0, 7, -2]} angle={0.72} penumbra={0.8} intensity={95} color="#ffd69a" distance={22} />

      {/* Main stone floor and subtle inlaid borders */}
      <Box position={[0, -0.22, 0]} size={[18, 0.44, 14]} color="#8e7b66" roughness={0.42} />
      <Box position={[0, 0.01, 0]} size={[16.8, 0.025, 12.8]} color="#b6a48b" roughness={0.35} />
      <Box position={[0, 0.03, 0]} size={[16.35, 0.025, 12.35]} color="#98836b" roughness={0.38} />

      {/* Gallery walls: front stays open so the room is visible from the entrance */}
      <Box position={[0, 3.8, -6.9]} size={[18, 7.6, 0.38]} color="#d5c6b0" />
      <Box position={[-8.9, 3.8, 0]} size={[0.38, 7.6, 14]} color="#c8b79e" />
      <Box position={[8.9, 3.8, 0]} size={[0.38, 7.6, 14]} color="#c8b79e" />

      {/* Ceiling edge beams and cornices */}
      <Box position={[0, 7.55, -6.55]} size={[18, 0.28, 0.55]} color="#a68f73" />
      <Box position={[-8.55, 7.55, 0]} size={[0.55, 0.28, 13.5]} color="#a68f73" />
      <Box position={[8.55, 7.55, 0]} size={[0.55, 0.28, 13.5]} color="#a68f73" />
      <Box position={[0, 7.72, 0]} size={[17.2, 0.12, 13.2]} color="#30251f" />

      {/* Seven memory frames along the back wall */}
      {FRAME_POSITIONS.map((x, index) => (
        <GalleryFrame key={x} position={[x, 4.25, -6.62]} color={ARTWORK_COLORS[index]} index={index} />
      ))}

      <Dedication />
      <WallSconce position={[-8.65, 4.1, -3.8]} />
      <WallSconce position={[-8.65, 4.1, 3.8]} />
      <WallSconce position={[8.65, 4.1, -3.8]} />
      <WallSconce position={[8.65, 4.1, 3.8]} />

      <Column position={[-7.1, 0, -3.8]} />
      <Column position={[7.1, 0, -3.8]} />
      <Column position={[-7.1, 0, 3.5]} />
      <Column position={[7.1, 0, 3.5]} />

      <Pedestal position={[-3.1, 0, 0.2]} />
      <Pedestal position={[3.1, 0, 0.2]} />
    </>
  );
}
