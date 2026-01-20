import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { motion, useInView } from 'framer-motion';

const WireframeGlobe = () => {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.002;
    }
  });

  // Generate latitude/longitude grid lines
  const gridLines = useMemo(() => {
    const lines: THREE.Vector3[][] = [];
    const radius = 2;
    
    // Latitude lines
    for (let lat = -80; lat <= 80; lat += 20) {
      const points: THREE.Vector3[] = [];
      const phi = (90 - lat) * (Math.PI / 180);
      for (let lon = 0; lon <= 360; lon += 5) {
        const theta = lon * (Math.PI / 180);
        points.push(new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.cos(phi),
          radius * Math.sin(phi) * Math.sin(theta)
        ));
      }
      lines.push(points);
    }
    
    // Longitude lines
    for (let lon = 0; lon < 360; lon += 30) {
      const points: THREE.Vector3[] = [];
      const theta = lon * (Math.PI / 180);
      for (let lat = -90; lat <= 90; lat += 5) {
        const phi = (90 - lat) * (Math.PI / 180);
        points.push(new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.cos(phi),
          radius * Math.sin(phi) * Math.sin(theta)
        ));
      }
      lines.push(points);
    }
    
    return lines;
  }, []);

  // Generate random points for cities/nodes
  const nodePoints = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const radius = 2.02;
    
    for (let i = 0; i < 200; i++) {
      const phi = Math.acos(-1 + (2 * i) / 200);
      const theta = Math.sqrt(200 * Math.PI) * phi;
      
      points.push(new THREE.Vector3(
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi)
      ));
    }
    
    return new Float32Array(points.flatMap(p => [p.x, p.y, p.z]));
  }, []);

  return (
    <group ref={groupRef}>
      {/* Wireframe sphere base */}
      <Sphere args={[1.98, 32, 32]}>
        <meshBasicMaterial
          color="#8b5cf6" 
          wireframe 
          transparent 
          opacity={0.1}
        />
      </Sphere>
      
      {/* Grid lines */}
      {gridLines.map((points, index) => (
        <line key={index}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={points.length}
              array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial 
            color="#00ffff" 
            transparent 
            opacity={0.3}
          />
        </line>
      ))}
      
      {/* Data points */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodePoints.length / 3}
            array={nodePoints}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00ffff"
          size={0.03}
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
      
      {/* Outer glow ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.1, 2.15, 64]} />
        <meshBasicMaterial 
          color="#8b5cf6" 
          transparent 
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Atmospheric glow */}
      <Sphere args={[2.2, 32, 32]}>
        <meshBasicMaterial 
          color="#8b5cf6" 
          transparent 
          opacity={0.05}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  );
};

const PulsingRings = () => {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (ring1Ref.current) {
      ring1Ref.current.scale.setScalar(1 + Math.sin(time) * 0.05);
      (ring1Ref.current.material as THREE.MeshBasicMaterial).opacity = 0.2 + Math.sin(time) * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.scale.setScalar(1 + Math.sin(time + 2) * 0.05);
      (ring2Ref.current.material as THREE.MeshBasicMaterial).opacity = 0.15 + Math.sin(time + 2) * 0.1;
    }
    if (ring3Ref.current) {
      ring3Ref.current.scale.setScalar(1 + Math.sin(time + 4) * 0.05);
      (ring3Ref.current.material as THREE.MeshBasicMaterial).opacity = 0.1 + Math.sin(time + 4) * 0.1;
    }
  });

  return (
    <>
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.5, 0.01, 16, 100]} />
        <meshBasicMaterial color="#00ffff" transparent opacity={0.2} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[Math.PI / 2.5, Math.PI / 4, 0]}>
        <torusGeometry args={[2.7, 0.01, 16, 100]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.15} />
      </mesh>
      <mesh ref={ring3Ref} rotation={[Math.PI / 6, Math.PI / 3, 0]}>
        <torusGeometry args={[2.9, 0.01, 16, 100]} />
        <meshBasicMaterial color="#00ffff" transparent opacity={0.1} />
      </mesh>
    </>
  );
};

export const GlobeSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="coverage" className="relative py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="text-meta gradient-text mb-4 block">Global Coverage</span>
          <h2 className="text-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6 px-4">
            195+ Countries<br />
            <span className="gradient-text">Real-Time Monitoring</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto px-4">
            Environmental intelligence spanning every continent. 
            From arctic tundra to tropical rainforests—we've got you covered.
          </p>
        </motion.div>

        {/* 3D Globe Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px]"
        >
          {/* Glow effect behind globe */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full bg-primary/20 blur-3xl" />
          </div>
          
          <Canvas
            camera={{ position: [0, 0, 6], fov: 45 }}
            style={{ background: 'transparent' }}
          >
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#8b5cf6" />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00ffff" />
            
            <WireframeGlobe />
            <PulsingRings />
            
            <OrbitControls 
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.5}
              minPolarAngle={Math.PI / 3}
              maxPolarAngle={Math.PI / 1.5}
            />
          </Canvas>

          {/* Stats overlay */}
          <div className="absolute bottom-4 md:bottom-8 left-4 right-4 flex flex-wrap justify-center gap-4 md:gap-8">
            {[
              { label: 'Data Points', value: '2.4B+' },
              { label: 'Updates/Day', value: '86K' },
              { label: 'Active Sensors', value: '12M' },
            ].map((stat) => (
              <div key={stat.label} className="text-center glass px-4 py-2 md:px-6 md:py-3 rounded-xl">
                <div className="text-display text-lg md:text-2xl gradient-text">{stat.value}</div>
                <div className="text-meta text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
