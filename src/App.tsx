import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment, Float, Text, MeshDistortMaterial } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Terminal, Layout, Monitor, Coffee, Zap } from 'lucide-react'

const OfficeBox = () => {
  return (
    <mesh receiveShadow castShadow>
      <boxGeometry args={[10, 0.2, 10]} />
      <meshStandardMaterial color="#050505" />
    </mesh>
  )
}

const FloatingDisplay = ({ position, title, content }: any) => {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5} position={position}>
      <mesh castShadow>
        <boxGeometry args={[3, 2, 0.1]} />
        <meshStandardMaterial color="#111" emissive="#ff00ff" emissiveIntensity={0.2} metalness={0.8} roughness={0.2} />
      </mesh>
      <Text
        position={[0, 0, 0.06]}
        fontSize={0.2}
        color="white"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
      >
        {title}
      </Text>
    </Float>
  )
}

function App() {
  const [activeTab, setActiveTab] = useState('main')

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
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} castShadow />
            <spotLight position={[-5, 5, 5]} angle={0.15} penumbra={1} intensity={2} castShadow />

            <OfficeBox />
            
            {/* LIA Virtual Presence */}
            <Float speed={4} rotationIntensity={1} floatIntensity={2}>
              <mesh position={[0, 3, 0]}>
                <sphereGeometry args={[1, 64, 64]} />
                <MeshDistortMaterial color="#ff00ff" speed={5} distort={0.4} />
              </mesh>
            </Float>

            <FloatingDisplay position={[-4, 4, -2]} title="CORE_STATS" />
            <FloatingDisplay position={[4, 4, -2]} title="LIVE_STREAM" />
            <FloatingDisplay position={[0, 1.5, 4]} title="COMMAND_CENTER" />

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
    </div>
  )
}

export default App
