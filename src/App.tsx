import React, { Suspense, useState, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment, Float, Text, MeshDistortMaterial, useGLTF } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal, Layout, X } from 'lucide-react'

const OfficeBox = () => {
  return (
    <mesh receiveShadow castShadow position={[0, -0.1, 0]}>
      <boxGeometry args={[20, 0.2, 20]} />
      <meshStandardMaterial color="#050505" />
    </mesh>
  )
}

interface ModelProps {
  url: string
  position?: [number, number, number]
  scale?: number | [number, number, number]
  rotation?: [number, number, number]
}

const Model = ({ url, position, scale, rotation }: ModelProps) => {
  const { scene } = useGLTF(url)
  return <primitive object={scene.clone()} position={position} scale={scale} rotation={rotation} castShadow receiveShadow />
}

const Desk = (props: React.JSX.IntrinsicElements['group']) => {
  return (
    <group {...props}>
      {/* Top */}
      <mesh castShadow receiveShadow position={[0, 0.7, 0]}>
        <boxGeometry args={[4, 0.1, 2]} />
        <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Neon Edge */}
      <mesh position={[0, 0.7, 1.01]}>
        <boxGeometry args={[4, 0.02, 0.02]} />
        <meshStandardMaterial emissive="#00ffff" emissiveIntensity={2} />
      </mesh>
      {/* Legs */}
      <mesh castShadow position={[-1.8, 0.35, 0.8]}>
        <boxGeometry args={[0.1, 0.7, 0.1]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh castShadow position={[1.8, 0.35, 0.8]}>
        <boxGeometry args={[0.1, 0.7, 0.1]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh castShadow position={[-1.8, 0.35, -0.8]}>
        <boxGeometry args={[0.1, 0.7, 0.1]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh castShadow position={[1.8, 0.35, -0.8]}>
        <boxGeometry args={[0.1, 0.7, 0.1]} />
        <meshStandardMaterial color="#222" />
      </mesh>
    </group>
  )
}

const LiaCore = () => {
  const groupRef = useRef<THREE.Group>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.5
    if (ring2Ref.current) ring2Ref.current.rotation.x = t * 0.3
    if (ring3Ref.current) ring3Ref.current.rotation.y = t * 0.4
    if (groupRef.current) groupRef.current.position.y = 3 + Math.sin(t) * 0.2
  })

  return (
    <group ref={groupRef}>
      <Float speed={4} rotationIntensity={1} floatIntensity={2}>
        <mesh>
          <sphereGeometry args={[0.8, 64, 64]} />
          <MeshDistortMaterial color="#ff00ff" speed={5} distort={0.4} emissive="#ff00ff" emissiveIntensity={0.5} />
        </mesh>
      </Float>

      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.5, 0.02, 16, 100]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={2} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.8, 0.02, 16, 100]} />
        <meshStandardMaterial color="#ff00ff" emissive="#ff00ff" emissiveIntensity={2} />
      </mesh>
      <mesh ref={ring3Ref} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[2.1, 0.02, 16, 100]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={2} />
      </mesh>

      <pointLight intensity={2} distance={5} color="#ff00ff" />
    </group>
  )
}

const ServerUnit = (props: React.JSX.IntrinsicElements['group']) => {
  return (
    <group {...props}>
      <mesh castShadow>
        <boxGeometry args={[1, 2, 1]} />
        <meshStandardMaterial color="#111" />
      </mesh>
      {/* Lights */}
      <mesh position={[0.51, 0.5, 0.2]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial emissive="#00ff66" emissiveIntensity={2} />
      </mesh>
      <mesh position={[0.51, 0.3, 0.2]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial emissive="#ff0000" emissiveIntensity={2} />
      </mesh>
      <mesh position={[0.51, 0.1, 0.2]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial emissive="#00ffff" emissiveIntensity={2} />
      </mesh>
    </group>
  )
}

interface FloatingDisplayProps {
  position: [number, number, number]
  title: string
  onClick: () => void
}

const FloatingDisplay = ({ position, title, onClick }: FloatingDisplayProps) => {
  const [hovered, setHovered] = useState(false)

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5} position={position}>
      <mesh
        castShadow
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[3, 2, 0.1]} />
        <meshStandardMaterial
          color={hovered ? "#222" : "#111"}
          emissive={hovered ? "#00ffff" : "#ff00ff"}
          emissiveIntensity={hovered ? 0.5 : 0.2}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <Text
        position={[0, 0, 0.06]}
        fontSize={0.2}
        color="white"
      >
        {title}
      </Text>
    </Float>
  )
}

function App() {
  const [modal, setModal] = useState<{ isOpen: boolean, title: string, data: Record<string, string | number> | null }>({
    isOpen: false,
    title: '',
    data: null
  })

  const openModal = (title: string, data: Record<string, string | number>) => {
    setModal({ isOpen: true, title, data })
  }

  const serverData = {
    CORE_STATS: { cpu: '12%', ram: '4.2GB / 32GB', temp: '42°C', uptime: '128d 4h' },
    LIVE_STREAM: { viewers: 1240, bitrate: '6500kbps', status: 'Healthy', latency: '22ms' },
    COMMAND_CENTER: { last_login: '2026-02-24', access_level: 'ORACLE', systems: 'ONLINE' }
  }

  return (
    <div className="h-screen w-screen bg-[#020202] overflow-hidden flex flex-col">
      {/* UI Overlay */}
      <nav className="fixed top-0 left-0 w-full p-6 z-10 flex justify-between items-center pointer-events-none">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white font-black text-2xl tracking-tighter pointer-events-auto"
        >
          LIA<span className="text-magenta text-[#ff00ff]">_</span>OFFICE
        </motion.h1>
        
        <div className="flex gap-4 pointer-events-auto">
          <button className="bg-white/5 border border-white/10 text-white/60 p-2 rounded-full hover:text-[#ff00ff] hover:border-[#ff00ff]/50 transition-all backdrop-blur-md">
            <Layout size={20} />
          </button>
          <button className="bg-white/5 border border-white/10 text-white/60 p-2 rounded-full hover:text-[#ff00ff] hover:border-[#ff00ff]/50 transition-all backdrop-blur-md">
            <Terminal size={20} />
          </button>
        </div>
      </nav>

      {/* 3D Scene */}
      <div className="flex-1">
        <Canvas shadows>
          <PerspectiveCamera makeDefault position={[0, 5, 12]} fov={50} />
          <OrbitControls maxPolarAngle={Math.PI / 2.1} minDistance={5} maxDistance={20} />
          
          <Suspense fallback={null}>
            <Environment preset="night" />
            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#00ffff" castShadow />
            <spotLight position={[-5, 5, 5]} angle={0.15} penumbra={1} intensity={3} color="#ff00ff" castShadow />

            <OfficeBox />

            <EffectComposer>
              <Bloom luminanceThreshold={1} luminanceSmoothing={0.9} height={300} />
            </EffectComposer>

            <Desk position={[0, 0, -2]} />
            <Suspense fallback={null}>
              <Model
                url="https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf/SheenChair.glb"
                position={[0, 0, -0.5]}
                scale={1.5}
                rotation={[0, Math.PI, 0]}
              />
              <Model
                url="https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf/Soldier.glb"
                position={[3, 0, -3]}
                scale={2}
              />
            </Suspense>

            <ServerUnit position={[-4, 1, -4]} />
            <ServerUnit position={[-5.2, 1, -4]} />
            
            {/* LIA Virtual Presence */}
            <LiaCore />

            <FloatingDisplay
              position={[-4, 4, -2]}
              title="CORE_STATS"
              onClick={() => openModal('CORE_STATS', serverData.CORE_STATS)}
            />
            <FloatingDisplay
              position={[4, 4, -2]}
              title="LIVE_STREAM"
              onClick={() => openModal('LIVE_STREAM', serverData.LIVE_STREAM)}
            />
            <FloatingDisplay
              position={[0, 1.5, 4]}
              title="COMMAND_CENTER"
              onClick={() => openModal('COMMAND_CENTER', serverData.COMMAND_CENTER)}
            />

            <gridHelper args={[20, 20, "#ff00ff", "#111"]} position={[0, 0.1, 0]} />
          </Suspense>
        </Canvas>
      </div>

      {/* Footer Info */}
      <footer className="fixed bottom-0 left-0 w-full p-8 flex justify-between items-end pointer-events-none">
        <div className="bg-black/40 border border-white/5 p-4 rounded-2xl backdrop-blur-xl pointer-events-auto">
          <p className="text-[0.6rem] font-bold text-white/30 uppercase tracking-widest mb-1">Status</p>
          <div className="flex items-center gap-2 text-[#00ff66] text-xs font-mono">
            <div className="w-2 h-2 bg-[#00ff66] rounded-full animate-pulse shadow-[0_0_10px_#00ff66]" />
            LIA_PRESENCE_ACTIVE
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-white/20 text-[0.6rem] font-mono mb-2 tracking-widest italic">"A Dona da Caneta tem um lugar pra sentar agora." 💅</p>
          <div className="flex gap-2 justify-end pointer-events-auto">
             <div className="bg-[#ff00ff]/10 text-[#ff00ff] px-3 py-1 rounded-full text-[0.6rem] font-bold border border-[#ff00ff]/20 uppercase tracking-widest">Oracle_Cloud</div>
             <div className="bg-white/5 text-white/40 px-3 py-1 rounded-full text-[0.6rem] font-bold border border-white/10 uppercase tracking-widest">Build_v1.0</div>
          </div>
        </div>
      </footer>

      {/* Modal System */}
      <AnimatePresence>
        {modal.isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#0a0a0a] border border-[#ff00ff]/30 p-8 rounded-3xl max-w-md w-full relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ff00ff] to-transparent" />

              <div className="flex justify-between items-center mb-6">
                <h2 className="text-[#ff00ff] font-mono text-xl font-bold tracking-widest">{modal.title}</h2>
                <button
                  onClick={() => setModal({ ...modal, isOpen: false })}
                  className="text-white/40 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                {modal.data && Object.entries(modal.data).map(([key, value]) => (
                  <div key={key} className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white/40 text-xs uppercase font-mono">{key}</span>
                    <span className="text-[#00ffff] font-mono font-bold">{value}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setModal({ ...modal, isOpen: false })}
                className="w-full mt-8 bg-[#ff00ff]/10 hover:bg-[#ff00ff]/20 text-[#ff00ff] py-3 rounded-xl border border-[#ff00ff]/30 font-bold tracking-widest transition-all uppercase text-xs"
              >
                Close Connection
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
