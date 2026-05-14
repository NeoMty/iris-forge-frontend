'use client'

import { motion } from 'framer-motion'
import { TesseraFragment } from './TesseraFragment'

// Tessera data for Iris portrait (modern goddess with glasses and tie-dye)
const tesseraData = [
  // Dark Hair - Top/Crown
  { color: '#2C1810', top: 50, left: 120, delay: 0 },
  { color: '#3D2817', top: 50, left: 136, delay: 0.02 },
  { color: '#2C1810', top: 50, left: 152, delay: 0.04 },
  { color: '#3D2817', top: 50, left: 168, delay: 0.06 },
  { color: '#2C1810', top: 50, left: 184, delay: 0.08 },
  
  // Hair - Upper sides
  { color: '#3D2817', top: 66, left: 104, delay: 0.1 },
  { color: '#2C1810', top: 66, left: 120, delay: 0.12 },
  { color: '#3D2817', top: 66, left: 184, delay: 0.14 },
  { color: '#2C1810', top: 66, left: 200, delay: 0.16 },
  
  // Forehead/Face - Skin tone
  { color: '#C89B6D', top: 66, left: 136, delay: 0.18 },
  { color: '#D4A574', top: 66, left: 152, delay: 0.2 },
  { color: '#C89B6D', top: 66, left: 168, delay: 0.22 },
  
  // Hair sides + Face
  { color: '#2C1810', top: 82, left: 104, delay: 0.24 },
  { color: '#D4A574', top: 82, left: 120, delay: 0.26 },
  { color: '#C89B6D', top: 82, left: 136, delay: 0.28 },
  { color: '#D4A574', top: 82, left: 152, delay: 0.3 },
  { color: '#C89B6D', top: 82, left: 168, delay: 0.32 },
  { color: '#D4A574', top: 82, left: 184, delay: 0.34 },
  { color: '#3D2817', top: 82, left: 200, delay: 0.36 },
  
  // Glasses frames (dark) + Eyes
  { color: '#2C1810', top: 98, left: 104, delay: 0.38 },
  { color: '#1A1A1A', top: 98, left: 120, delay: 0.4 },
  { color: '#D4A574', top: 98, left: 136, delay: 0.42 },
  { color: '#1A1A1A', top: 98, left: 152, delay: 0.44 },
  { color: '#D4A574', top: 98, left: 168, delay: 0.46 },
  { color: '#1A1A1A', top: 98, left: 184, delay: 0.48 },
  { color: '#3D2817', top: 98, left: 200, delay: 0.5 },
  
  // Lower face + Hair
  { color: '#2C1810', top: 114, left: 104, delay: 0.52 },
  { color: '#C89B6D', top: 114, left: 120, delay: 0.54 },
  { color: '#D4A574', top: 114, left: 136, delay: 0.56 },
  { color: '#C89B6D', top: 114, left: 152, delay: 0.58 },
  { color: '#D4A574', top: 114, left: 168, delay: 0.6 },
  { color: '#C89B6D', top: 114, left: 184, delay: 0.62 },
  { color: '#3D2817', top: 114, left: 200, delay: 0.64 },
  
  // Chin/Neck + Hair
  { color: '#2C1810', top: 130, left: 104, delay: 0.66 },
  { color: '#D4A574', top: 130, left: 120, delay: 0.68 },
  { color: '#C89B6D', top: 130, left: 136, delay: 0.7 },
  { color: '#D4A574', top: 130, left: 152, delay: 0.72 },
  { color: '#C89B6D', top: 130, left: 168, delay: 0.74 },
  { color: '#D4A574', top: 130, left: 184, delay: 0.76 },
  { color: '#2C1810', top: 130, left: 200, delay: 0.78 },
  
  // Shoulders - Rainbow tie-dye pattern starts
  { color: '#9D4EDD', top: 146, left: 88, delay: 0.8 },
  { color: '#4895EF', top: 146, left: 104, delay: 0.82 },
  { color: '#4CC9F0', top: 146, left: 120, delay: 0.84 },
  { color: '#06FFA5', top: 146, left: 136, delay: 0.86 },
  { color: '#FFD60A', top: 146, left: 152, delay: 0.88 },
  { color: '#FF6B35', top: 146, left: 168, delay: 0.9 },
  { color: '#FF006E', top: 146, left: 184, delay: 0.92 },
  { color: '#9D4EDD', top: 146, left: 200, delay: 0.94 },
  { color: '#4361EE', top: 146, left: 216, delay: 0.96 },
  
  // Upper torso - Tie-dye continues
  { color: '#7B2CBF', top: 162, left: 88, delay: 0.98 },
  { color: '#00F5FF', top: 162, left: 104, delay: 1 },
  { color: '#06FFA5', top: 162, left: 120, delay: 1.02 },
  { color: '#FFD60A', top: 162, left: 136, delay: 1.04 },
  { color: '#FFC300', top: 162, left: 152, delay: 1.06 },
  { color: '#FB5607', top: 162, left: 168, delay: 1.08 },
  { color: '#F72585', top: 162, left: 184, delay: 1.1 },
  { color: '#7B2CBF', top: 162, left: 200, delay: 1.12 },
  { color: '#4CC9F0', top: 162, left: 216, delay: 1.14 },
  
  // Mid torso - More rainbow
  { color: '#4895EF', top: 178, left: 104, delay: 1.16 },
  { color: '#4CC9F0', top: 178, left: 120, delay: 1.18 },
  { color: '#FFB703', top: 178, left: 136, delay: 1.2 },
  { color: '#FF6B35', top: 178, left: 152, delay: 1.22 },
  { color: '#FF006E', top: 178, left: 168, delay: 1.24 },
  { color: '#9D4EDD', top: 178, left: 184, delay: 1.26 },
  { color: '#00F5FF', top: 178, left: 200, delay: 1.28 },
  
  // Lower torso - Rainbow swirl
  { color: '#9D4EDD', top: 194, left: 104, delay: 1.3 },
  { color: '#06FFA5', top: 194, left: 120, delay: 1.32 },
  { color: '#FFD60A', top: 194, left: 136, delay: 1.34 },
  { color: '#FB5607', top: 194, left: 152, delay: 1.36 },
  { color: '#D90429', top: 194, left: 168, delay: 1.38 },
  { color: '#4361EE', top: 194, left: 184, delay: 1.4 },
  { color: '#4CC9F0', top: 194, left: 200, delay: 1.42 },
]

export function IrisConsecration() {
  return (
    <div className="min-h-screen bg-archive-black flex items-center justify-center overflow-hidden">
      <div className="text-center relative">
        {/* Iris Mosaic */}
        <div className="relative w-80 h-80 mx-auto mb-12">
          {/* Tessera fragments */}
          {tesseraData.map((tessera, i) => (
            <TesseraFragment
              key={i}
              color={tessera.color}
              top={tessera.top}
              left={tessera.left}
              delay={tessera.delay}
            />
          ))}
          
          {/* Bronze outline */}
          <motion.div
            className="absolute inset-0 -m-2.5 rounded-full border-2 border-iris-gold"
            initial={{ opacity: 0, boxShadow: '0 0 0 rgba(200, 155, 60, 0)' }}
            animate={{ 
              opacity: 0.7,
              boxShadow: '0 0 15px rgba(200, 155, 60, 0.3)'
            }}
            transition={{ delay: 2, duration: 1 }}
          />
          
          {/* Consecration pulse */}
          <motion.div
            className="absolute inset-0 -m-5 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(157,78,221,0.3) 0%, rgba(67,97,238,0.2) 25%, rgba(76,201,240,0.2) 50%, rgba(255,214,10,0.2) 75%, transparent 100%)'
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0, scale: 2 }}
            transition={{ delay: 2.5, duration: 1.5 }}
          />
        </div>

        {/* Status text */}
        <motion.div
          className="text-text-muted text-sm uppercase tracking-widest space-y-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 0.5 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5, duration: 0.5 }}
          >
            IRIS IMAGE CONSTRUCTED
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4, duration: 0.5 }}
          >
            TESSERAE CORE CONSECRATED
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4.5, duration: 0.5 }}
          >
            SAFE ARCHIVE SESSION OPENED
          </motion.div>
        </motion.div>

        {/* Forge mark */}
        <motion.div
          className="mt-8 text-text-disabled text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5, duration: 0.5 }}
        >
          Hephaestus Cabin Engineering Division <span className="text-forge-dim">•</span> Iris Relay Active
        </motion.div>
      </div>
    </div>
  )
}
