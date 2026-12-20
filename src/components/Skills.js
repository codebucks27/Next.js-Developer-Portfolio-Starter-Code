import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedText from './AnimatedText'

const skillsData = [
  {
    "pillar": "Advanced Electronics",
    "categories": [
      {
        "name": "Near-Source Cooling",
        "subSkills": [
          {
            "name": "Microchannel Heat Sinks & Cold Plates"
          },
          {
            "name": "Near-Junction Cooling"
          },
          {
            "name": "High-Heat-Flux (HHF) Design"
          },
          {
            "name": "Hotspot Mitigation"
          },
          {
            "name": "Thermal-Hydraulic Trade-offs"
          }
        ]
      },
      {
        "name": "Adaptive & Optimal Design",
        "subSkills": [
          {
            "name": "ThermoMechanoSensing (TMS)"
          },
          {
            "name": "Morphing Microsurfaces"
          },
          {
            "name": "Field-Aware Sensing & Actuation"
          },
          {
            "name": "PID-Based Adaptive Control"
          },
          {
            "name": "Topology Optimization (AminTopo)"
          },
          {
            "name": "Adjoint Sensitivities & MMA"
          },
          {
            "name": "Multiobjective Pareto Optimization"
          }
        ]
      },
      {
        "name": "Packaging & Reliability",
        "subSkills": [
          {
            "name": "2.5D / 3D-IC Packaging & Chiplets"
          },
          {
            "name": "Semiconductor Assembly Modeling"
          },
          {
            "name": "Microgap Capillary-Driven Flow"
          },
          {
            "name": "Epoxy Dispensing & Testing"
          },
          {
            "name": "Interface Stress & Warpage"
          },
          {
            "name": "Fit & Tolerance Analysis"
          },
          {
            "name": "JEDEC Thermal Metrics (θJA/θJC)"
          }
        ]
      },
      {
        "name": "Engineering Design & V&V",
        "subSkills": [
          {
            "name": "CAD (SolidWorks, CATIA, AutoCAD)"
          },
          {
            "name": "Prototyping, Drafting & Fabrication"
          },
          {
            "name": "DFM & Design of Experiments"
          },
          {
            "name": "DAQ & Instrumentation"
          },
          {
            "name": "Simulation-to-Test Correlation"
          },
          {
            "name": "Feasibility & Root-Cause Analysis"
          }
        ]
      }
    ]
  },
  {
    "pillar": "Energy and Sustainability",
    "categories": [
      {
        "name": "Datacenter Infrastructure",
        "subSkills": [
          {
            "name": "Air Cooling (CRAC/CRAH)"
          },
          {
            "name": "Liquid Cooling (DLC/DRC/Immersion)"
          },
          {
            "name": "Rear-Door Heat Exchangers"
          },
          {
            "name": "Hot/Cold Aisle Containment"
          },
          {
            "name": "Rack-to-Facility Integration"
          },
          {
            "name": "Heat Pipes & Vapor Chambers"
          }
        ]
      },
      {
        "name": "Performance Metrics & KPIs",
        "subSkills": [
          {
            "name": "PUE (Power Usage Effectiveness)"
          },
          {
            "name": "WUE (Water Usage Effectiveness)"
          },
          {
            "name": "CUE (Carbon Usage Effectiveness)"
          },
          {
            "name": "Energy Use Intensity (EUI) Reduction"
          }
        ]
      },
      {
        "name": "HVAC & Plant Systems",
        "subSkills": [
          {
            "name": "Chillers & Cooling Towers"
          },
          {
            "name": "Central Plant & HVAC Optimization"
          },
          {
            "name": "Continuous Commissioning (CC)"
          },
          {
            "name": "Economizer / Free Cooling"
          },
          {
            "name": "Field Testing & Thermal Validation"
          }
        ]
      },
      {
        "name": "Analysis Software",
        "subSkills": [
          {
            "name": "EnergyPlus"
          },
          {
            "name": "Engineering Equation Solver (EES)"
          },
          {
            "name": "NIST REFPROP"
          },
          {
            "name": "WinAM"
          }
        ]
      }
    ]
  },
  {
    "pillar": "Physics Fundamentals",
    "categories": [
      {
        "name": "Fluid Dynamics & Multiphase",
        "subSkills": [
          {
            "name": "Bubble Collapse & Re-entrant Jets"
          },
          {
            "name": "Rayleigh-Plesset Analysis"
          },
          {
            "name": "Non-Spherical Particle Rheology"
          },
          {
            "name": "Multiphase Flow & Boiling"
          },
          {
            "name": "CFD, CHT & FSI"
          },
          {
            "name": "Level-Set Tracking & ALE"
          },
          {
            "name": "AMR / ATA"
          }
        ]
      },
      {
        "name": "Multiscale Physics",
        "subSkills": [
          {
            "name": "MD (LAMMPS)"
          },
          {
            "name": "DFT (Gaussian16, Quantum ESPRESSO)"
          },
          {
            "name": "LBM (Palabos, UT-LBM)"
          },
          {
            "name": "Surface Evolver & Energy Minimization"
          },
          {
            "name": "Knudsen Number & Continuum Validity"
          },
          {
            "name": "Interfacial Transport & Adsorption"
          },
          {
            "name": "Molecular Energetics & Vibrations"
          },
          {
            "name": "OVITO & VESTA"
          }
        ]
      },
      {
        "name": "Numerical Methods & Tools",
        "subSkills": [
          {
            "name": "OpenFOAM & COMSOL"
          },
          {
            "name": "ANSYS Fluent / Icepak / Mechanical"
          },
          {
            "name": "FEniCSx / DOLFINx"
          },
          {
            "name": "Custom Solvers & UDF/UDE"
          },
          {
            "name": "Gmsh / Ansys Mesh / ICEM"
          },
          {
            "name": "ParaView & Tecplot"
          },
          {
            "name": "SpaceClaim & DesignModeler"
          }
        ]
      },
      {
        "name": "Thermodynamics & Combustion",
        "subSkills": [
          {
            "name": "Microscale Thermodynamics"
          },
          {
            "name": "Analytical Transient Heat Conduction"
          },
          {
            "name": "Evolving-Domain Heat Transfer"
          },
          {
            "name": "Analytical & Integral ROMs"
          },
          {
            "name": "Catalytic Micro-Combustion"
          },
          {
            "name": "Porous Media Transport"
          }
        ]
      }
    ]
  },
  {
    "pillar": "Machine Learning and AI",
    "categories": [
      {
        "name": "Scientific Computing & AI",
        "subSkills": [
          {
            "name": "Physics-Informed Neural Networks (PINNs)"
          },
          {
            "name": "Surrogate / Reduced-Order Models"
          },
          {
            "name": "Uncertainty & Sensitivity Analysis"
          },
          {
            "name": "Bayesian Inference"
          },
          {
            "name": "Monte Carlo Simulations"
          },
          {
            "name": "FFT & Wavelet Analysis"
          }
        ]
      },
      {
        "name": "Data Analytics",
        "subSkills": [
          {
            "name": "Fault Detection & Diagnosis (FDD)"
          },
          {
            "name": "Ensemble Regression Models"
          },
          {
            "name": "Time-Series Prediction (LSTM)"
          },
          {
            "name": "Mission-Critical Data Analytics"
          }
        ]
      },
      {
        "name": "Quantum Computing",
        "subSkills": [
          {
            "name": "Quantum Algorithms (Grover’s, Shor’s)"
          },
          {
            "name": "Network Flow Optimization"
          },
          {
            "name": "Qiskit"
          }
        ]
      },
      {
        "name": "Programming & HPC",
        "subSkills": [
          {
            "name": "Python, MATLAB & Simulink"
          },
          {
            "name": "C++ / Julia / R"
          },
          {
            "name": "PETSc & MPI"
          },
          {
            "name": "JAX & Automatic Differentiation"
          },
          {
            "name": "Git / GitHub & Shell/Bash"
          },
          {
            "name": "HPC & Workflow Automation"
          }
        ]
      }
    ]
  }
]

const Level3Skill = ({ name }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.92 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.18 }}
    data-skill-label
    className='flex min-w-0 max-w-full items-center justify-center rounded-full bg-red-600 px-3 py-1.5 text-center text-[11px] font-bold leading-tight text-white shadow-lg break-words'
  >
    {name}
  </motion.div>
)

const Level2Skill = ({ name, active, onSelect }) => (
  <motion.button
    type="button"
    initial={{ opacity: 0, scale: 0.92 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.18 }}
    onMouseEnter={onSelect}
    onFocus={onSelect}
    onClick={onSelect}
    aria-expanded={active}
    data-skill-category
    className='relative z-20 flex min-w-0 max-w-full items-center justify-center rounded-full bg-blue-600 px-3 py-2 text-center text-xs font-bold leading-tight text-white shadow-xl cursor-pointer break-words focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
  >
    {name}
  </motion.button>
)

const Pillar = ({ name, categories }) => {
  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState(null)

  const close = () => {
    setExpanded(false)
    setActive(null)
  }

  const categoryRow = (start) => (
    <div className='relative z-20 grid w-full max-w-[540px] grid-cols-2 items-center gap-2 mx-auto'>
      {expanded && categories.slice(start, start + 2).map((category, index) => (
        <Level2Skill
          key={category.name}
          name={category.name}
          active={active === start + index}
          onSelect={() => setActive(start + index)}
        />
      ))}
    </div>
  )

  const skillRow = (top) => (
    <div className={`relative z-30 flex min-h-0 w-full justify-center ${top ? 'items-end' : 'items-start'}`}>
      {expanded && active !== null && (active < 2) === top && (
        <div className='relative grid w-full max-w-[540px] grid-cols-2 gap-1.5'>
          <div
            aria-hidden="true"
            className='pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[190px] w-[min(100%,320px)] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-red-500/30'
            style={{ background: 'repeating-radial-gradient(rgba(239,68,68,0.12) 4px, transparent 8px, transparent 35px)' }}
          />
          {categories[active].subSkills.map((skill) => (
            <Level3Skill key={skill.name} name={skill.name} />
          ))}
        </div>
      )}
    </div>
  )

  return (
    <div
      className='relative grid h-full w-full min-w-0 max-w-[580px] mx-auto grid-rows-[minmax(0,1fr)_44px_72px_44px_minmax(0,1fr)] gap-1.5 p-1'
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={(event) => {
        if (!event.currentTarget.contains(document.activeElement)) close()
      }}
      onFocusCapture={() => setExpanded(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) close()
      }}
      onKeyDown={(event) => { if (event.key === 'Escape') close() }}
    >
      {expanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          aria-hidden="true"
          className='pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(100%,500px)] aspect-square rounded-full border-[5px] border-blue-500/20'
          style={{ background: 'repeating-radial-gradient(rgba(59,130,246,0.08) 5px, transparent 10px, transparent 60px)' }}
        />
      )}
      {skillRow(true)}
      {categoryRow(0)}
      <div className='relative z-20 flex items-center justify-center'>
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          aria-expanded={expanded}
          data-skill-pillar
          onClick={() => setExpanded(true)}
          className='flex items-center justify-center rounded-full font-black bg-[rgb(var(--foreground-rgb))] text-[rgb(var(--background-start-rgb))] px-5 py-6 shadow-2xl cursor-pointer text-center text-sm uppercase tracking-tighter focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
        >
          {name}
        </motion.button>
      </div>
      {categoryRow(2)}
      {skillRow(false)}
    </div>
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
              aria-expanded={openIndex === index}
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
                        className='inline-flex min-w-0 max-w-full break-words rounded-full bg-red-600 text-white text-xs sm:text-sm font-medium px-3 py-1.5'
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
        className='hidden lg:flex w-full h-[1240px] xl:h-[1160px] relative items-center justify-center rounded-full'
        style={{
          background: `repeating-radial-gradient(rgba(var(--foreground-rgb), 0.15) 4px, transparent 8px, transparent 100px)`
        }}
      >
        <motion.div className='flex items-center justify-center rounded-full font-black bg-[rgb(var(--foreground-rgb))] text-[rgb(var(--background-start-rgb))] p-10 xl:p-14 text-2xl xl:text-3xl shadow-2xl z-40'>
          PHYSICS
        </motion.div>

        <div className='absolute inset-0 grid grid-cols-2 grid-rows-2 gap-x-16 gap-y-36'>
          {skillsData.map((group) => (
            <Pillar key={group.pillar} name={group.pillar} categories={group.categories} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Skills
