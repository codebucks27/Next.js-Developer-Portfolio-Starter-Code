import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedText from './AnimatedText'

const skillsData = [
  {
    pillar: "Advanced Electronics",
    desktopPosition: { x: "-26vw", y: "-16vw" },
    categories: [
      {
        name: "Near-Source Cooling",
        x: "-180px",
        y: "-80px",
        subSkills: [
          { name: "Microchannel Heat Sinks & Cold Plates", x: "4px", y: "-100px" },
          { name: "Near-Junction Cooling", x: "34px", y: "-69px" },
          { name: "High-Heat-Flux (HHF) Design", x: "4px", y: "-38px" },
          { name: "Hotspot Mitigation", x: "34px", y: "46px" },
          { name: "Thermal-Hydraulic Trade-offs", x: "4px", y: "77px" }
        ]
      },
      {
        name: "Adaptive & Optimal Design",
        x: "80px",
        y: "-160px",
        subSkills: [
          { name: "ThermoMechanoSensing (TMS)", x: "-64px", y: "-131px" },
          { name: "Morphing Microsurfaces", x: "-34px", y: "-100px" },
          { name: "Field-Aware Sensing & Actuation", x: "-64px", y: "-69px" },
          { name: "PID-Based Adaptive Control", x: "-34px", y: "-38px" },
          { name: "Topology Optimization (AminTopo)", x: "-64px", y: "46px" },
          { name: "Adjoint Sensitivities & MMA", x: "-34px", y: "77px" },
          { name: "Multiobjective Pareto Optimization", x: "-64px", y: "108px" }
        ]
      },
      {
        name: "Packaging & Reliability",
        x: "-40px",
        y: "140px",
        subSkills: [
          { name: "2.5D / 3D-IC Packaging & Chiplets", x: "-64px", y: "-131px" },
          { name: "Semiconductor Assembly Modeling", x: "-34px", y: "-100px" },
          { name: "Microgap Capillary-Driven Flow", x: "-64px", y: "-69px" },
          { name: "Epoxy Dispensing & Testing", x: "-34px", y: "-38px" },
          { name: "Interface Stress & Warpage", x: "-64px", y: "46px" },
          { name: "Fit & Tolerance Analysis", x: "-34px", y: "77px" },
          { name: "JEDEC Thermal Metrics (θJA/θJC)", x: "-64px", y: "108px" }
        ]
      },
      {
        name: "Engineering Design & V&V",
        x: "-220px",
        y: "60px",
        subSkills: [
          { name: "CAD (SolidWorks, CATIA, AutoCAD)", x: "4px", y: "-100px" },
          { name: "Prototyping, Drafting & Fabrication", x: "34px", y: "-69px" },
          { name: "DFM & Design of Experiments", x: "4px", y: "-38px" },
          { name: "DAQ & Instrumentation", x: "34px", y: "46px" },
          { name: "Simulation-to-Test Correlation", x: "4px", y: "77px" },
          { name: "Feasibility & Root-Cause Analysis", x: "34px", y: "108px" }
        ]
      }
    ]
  },
  {
    pillar: "Energy and Sustainability",
    desktopPosition: { x: "26vw", y: "-16vw" },
    categories: [
      {
        name: "Datacenter Infrastructure",
        x: "-140px",
        y: "-140px",
        subSkills: [
          { name: "Air Cooling (CRAC/CRAH)", x: "-96px", y: "-100px" },
          { name: "Liquid Cooling (DLC/DRC/Immersion)", x: "-66px", y: "-69px" },
          { name: "Rear-Door Heat Exchangers", x: "-96px", y: "-38px" },
          { name: "Hot/Cold Aisle Containment", x: "-66px", y: "46px" },
          { name: "Rack-to-Facility Integration", x: "-96px", y: "77px" },
          { name: "Heat Pipes & Vapor Chambers", x: "-66px", y: "108px" }
        ]
      },
      {
        name: "Performance Metrics & KPIs",
        x: "140px",
        y: "-40px",
        subSkills: [
          { name: "PUE (Power Usage Effectiveness)", x: "-184px", y: "-69px" },
          { name: "WUE (Water Usage Effectiveness)", x: "-154px", y: "-38px" },
          { name: "CUE (Carbon Usage Effectiveness)", x: "-184px", y: "46px" },
          { name: "Energy Use Intensity (EUI) Reduction", x: "-154px", y: "77px" }
        ]
      },
      {
        name: "HVAC & Plant Systems",
        x: "-20px",
        y: "160px",
        subSkills: [
          { name: "Chillers & Cooling Towers", x: "-96px", y: "-100px" },
          { name: "Central Plant & HVAC Optimization", x: "-66px", y: "-69px" },
          { name: "Continuous Commissioning (CC)", x: "-96px", y: "-38px" },
          { name: "Economizer / Free Cooling", x: "-66px", y: "46px" },
          { name: "Field Testing & Thermal Validation", x: "-96px", y: "77px" }
        ]
      },
      {
        name: "Analysis Software",
        x: "200px",
        y: "100px",
        subSkills: [
          { name: "EnergyPlus", x: "-184px", y: "-69px" },
          { name: "Engineering Equation Solver (EES)", x: "-154px", y: "-38px" },
          { name: "NIST REFPROP", x: "-184px", y: "46px" },
          { name: "WinAM", x: "-154px", y: "77px" }
        ]
      }
    ]
  },
  {
    pillar: "Physics Fundamentals",
    desktopPosition: { x: "-26vw", y: "16vw" },
    categories: [
      {
        name: "Fluid Dynamics & Multiphase",
        x: "-160px",
        y: "80px",
        subSkills: [
          { name: "Bubble Collapse & Re-entrant Jets", x: "4px", y: "-131px" },
          { name: "Rayleigh-Plesset Analysis", x: "34px", y: "-100px" },
          { name: "Non-Spherical Particle Rheology", x: "4px", y: "-69px" },
          { name: "Multiphase Flow & Boiling", x: "34px", y: "-38px" },
          { name: "CFD, CHT & FSI", x: "4px", y: "46px" },
          { name: "Level-Set Tracking & ALE", x: "34px", y: "77px" },
          { name: "AMR / ATA", x: "4px", y: "108px" }
        ]
      },
      {
        name: "Multiscale Physics",
        x: "80px",
        y: "150px",
        subSkills: [
          { name: "MD (LAMMPS)", x: "-64px", y: "-131px" },
          { name: "DFT (Gaussian16, Quantum ESPRESSO)", x: "-34px", y: "-100px" },
          { name: "LBM (Palabos, UT-LBM)", x: "-64px", y: "-69px" },
          { name: "Surface Evolver & Energy Minimization", x: "-34px", y: "-38px" },
          { name: "Knudsen Number & Continuum Validity", x: "-64px", y: "46px" },
          { name: "Interfacial Transport & Adsorption", x: "-34px", y: "77px" },
          { name: "Molecular Energetics & Vibrations", x: "-64px", y: "108px" },
          { name: "OVITO & VESTA", x: "-34px", y: "139px" }
        ]
      },
      {
        name: "Numerical Methods & Tools",
        x: "-40px",
        y: "-160px",
        subSkills: [
          { name: "OpenFOAM & COMSOL", x: "-64px", y: "-131px" },
          { name: "ANSYS Fluent / Icepak / Mechanical", x: "-34px", y: "-100px" },
          { name: "FEniCSx / DOLFINx", x: "-64px", y: "-69px" },
          { name: "Custom Solvers & UDF/UDE", x: "-34px", y: "-38px" },
          { name: "Gmsh / Ansys Mesh / ICEM", x: "-64px", y: "46px" },
          { name: "ParaView & Tecplot", x: "-34px", y: "77px" },
          { name: "SpaceClaim & DesignModeler", x: "-64px", y: "108px" }
        ]
      },
      {
        name: "Thermodynamics & Combustion",
        x: "-240px",
        y: "-40px",
        subSkills: [
          { name: "Microscale Thermodynamics", x: "4px", y: "-100px" },
          { name: "Analytical Transient Heat Conduction", x: "34px", y: "-69px" },
          { name: "Evolving-Domain Heat Transfer", x: "4px", y: "-38px" },
          { name: "Analytical & Integral ROMs", x: "34px", y: "46px" },
          { name: "Catalytic Micro-Combustion", x: "4px", y: "77px" },
          { name: "Porous Media Transport", x: "34px", y: "108px" }
        ]
      }
    ]
  },
  {
    pillar: "Machine Learning and AI",
    desktopPosition: { x: "26vw", y: "16vw" },
    categories: [
      {
        name: "Scientific Computing & AI",
        x: "-140px",
        y: "100px",
        subSkills: [
          { name: "Physics-Informed Neural Networks (PINNs)", x: "-96px", y: "-100px" },
          { name: "Surrogate / Reduced-Order Models", x: "-66px", y: "-69px" },
          { name: "Uncertainty & Sensitivity Analysis", x: "-96px", y: "-38px" },
          { name: "Bayesian Inference", x: "-66px", y: "46px" },
          { name: "Monte Carlo Simulations", x: "-96px", y: "77px" },
          { name: "FFT & Wavelet Analysis", x: "-66px", y: "108px" }
        ]
      },
      {
        name: "Data Analytics",
        x: "140px",
        y: "40px",
        subSkills: [
          { name: "Fault Detection & Diagnosis (FDD)", x: "-184px", y: "-69px" },
          { name: "Ensemble Regression Models", x: "-154px", y: "-38px" },
          { name: "Time-Series Prediction (LSTM)", x: "-184px", y: "46px" },
          { name: "Mission-Critical Data Analytics", x: "-154px", y: "77px" }
        ]
      },
      {
        name: "Quantum Computing",
        x: "40px",
        y: "-160px",
        subSkills: [
          { name: "Quantum Algorithms (Grover’s, Shor’s)", x: "-96px", y: "-69px" },
          { name: "Network Flow Optimization", x: "-66px", y: "-38px" },
          { name: "Qiskit", x: "-96px", y: "46px" }
        ]
      },
      {
        name: "Programming & HPC",
        x: "220px",
        y: "120px",
        subSkills: [
          { name: "Python, MATLAB & Simulink", x: "-184px", y: "-100px" },
          { name: "C++ / Julia / R", x: "-154px", y: "-69px" },
          { name: "PETSc & MPI", x: "-184px", y: "-38px" },
          { name: "JAX & Automatic Differentiation", x: "-154px", y: "46px" },
          { name: "Git / GitHub & Shell/Bash", x: "-184px", y: "77px" },
          { name: "HPC & Workflow Automation", x: "-154px", y: "108px" }
        ]
      }
    ]
  }
]

const Level3Skill = ({ name, x, y }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0 }}
    className='absolute flex items-center justify-center rounded-full font-bold bg-red-600 text-white py-1.5 px-3 text-[11px] shadow-lg whitespace-nowrap z-30'
    style={{ left: x, top: y }}
  >
    {name}
  </motion.div>
)

const Level2Skill = ({ name, x, y, subSkills = [] }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className='absolute flex items-center justify-center rounded-full font-bold bg-blue-600 text-white py-2.5 px-4 text-xs shadow-xl cursor-pointer z-20 whitespace-nowrap'
      style={{ left: x, top: y }}
    >
      {name}

      <AnimatePresence>
        {isHovered && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute w-[320px] h-[320px] rounded-full border-[3px] border-red-500/30 -z-10"
              style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: `repeating-radial-gradient(rgba(239, 68, 68, 0.12) 4px, transparent 8px, transparent 35px)`
              }}
            />
            {subSkills.map((s, i) => <Level3Skill key={i} {...s} />)}
          </>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const Pillar = ({ name, x, y, children }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className='flex items-center justify-center rounded-full font-black bg-[rgb(var(--foreground-rgb))] text-[rgb(var(--background-start-rgb))] p-6 shadow-2xl cursor-pointer absolute z-10 whitespace-nowrap'
      initial={{ x: 0, y: 0 }}
      whileInView={{ x, y }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <span className="text-sm uppercase tracking-tighter">{name}</span>

      <AnimatePresence>
        {isHovered && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute w-[500px] h-[500px] rounded-full border-[5px] border-blue-500/20 -z-10"
              style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: `repeating-radial-gradient(rgba(59, 130, 246, 0.08) 5px, transparent 10px, transparent 60px)`
              }}
            />
            {children}
          </>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const MobileSkillGroup = ({ pillar, categories }) => {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className='w-full rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50/40 dark:bg-zinc-900/30 p-4 sm:p-5'>
      <h3 className='text-lg sm:text-xl font-bold mb-4 text-center'>{pillar}</h3>

      <div className='space-y-3'>
        {categories.map((category, index) => (
          <div
            key={`${pillar}-${category.name}`}
            className='rounded-xl border border-zinc-300 dark:border-zinc-700 overflow-hidden'
          >
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className='w-full text-left px-4 py-3 font-semibold bg-white dark:bg-zinc-800/70'
            >
              {category.name}
            </button>

            <AnimatePresence initial={false}>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className='overflow-hidden'
                >
                  <div className='px-4 py-4 flex flex-wrap gap-2 bg-zinc-50 dark:bg-zinc-900'>
                    {category.subSkills.map((skill) => (
                      <span
                        key={`${category.name}-${skill.name}`}
                        className='inline-flex rounded-full bg-red-600 text-white text-xs sm:text-sm font-medium px-3 py-1.5'
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  )
}

const Skills = () => {
  return (
    <div className='w-full flex flex-col items-center justify-center py-2'>
      <h2 className='font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-6 md:mb-10 w-full text-center'>
        <AnimatedText text="Specialized Expertise" className='mb-4' />
      </h2>

      {/* Mobile / Tablet */}
      <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden'>
        {skillsData.map((group) => (
          <MobileSkillGroup
            key={group.pillar}
            pillar={group.pillar}
            categories={group.categories}
          />
        ))}
      </div>

      {/* Desktop */}
      <div
        className='hidden lg:flex w-full min-h-[820px] xl:min-h-[920px] relative items-center justify-center rounded-full'
        style={{
          background: `repeating-radial-gradient(rgba(var(--foreground-rgb), 0.15) 4px, transparent 8px, transparent 100px)`
        }}
      >
        <motion.div className='flex items-center justify-center rounded-full font-black bg-[rgb(var(--foreground-rgb))] text-[rgb(var(--background-start-rgb))] p-10 xl:p-14 text-2xl xl:text-3xl shadow-2xl z-40'>
          PHYSICS
        </motion.div>

        {skillsData.map((group) => (
          <Pillar
            key={group.pillar}
            name={group.pillar}
            x={group.desktopPosition.x}
            y={group.desktopPosition.y}
          >
            {group.categories.map((category) => (
              <Level2Skill
                key={`${group.pillar}-${category.name}`}
                name={category.name}
                x={category.x}
                y={category.y}
                subSkills={category.subSkills}
              />
            ))}
          </Pillar>
        ))}
      </div>
    </div>
  )
}

export default Skills
