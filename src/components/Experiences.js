import { useScroll, motion } from 'framer-motion'
import React, { useRef } from 'react'
import LiIcon from './LiIcon'
import AnimatedText from './AnimatedText';


const Details = ({position, company, companylink, time, address, work}) => {
    const ref = useRef(null);
    return (
        <li ref={ref} className='my-8 first:mt-0 last:mb-0 w-[70%] sm:w-[80%] mx-auto flex flex-col items-start justify-between'>
            <LiIcon reference={ref}/>
            <motion.div initial={{y:50}} whileInView={{y:0}} transition={{duration:0.5, type:"spring"}}>
                <h3 className='capitalize font-bold text-lg sm:text-xl md:text-2xl text-[rgb(var(--foreground-rgb))]'> 
                    {position}&nbsp;
                    <a href={companylink} target='_blank' rel='noreferrer' className='!text-pink-600 capitalize'>
                        {company ? `@${company}` : ""}
                    </a>
                </h3>
                <span className='capitalize font-medium text-sm sm:text-base text-[rgb(var(--foreground-rgb))]/75'>
                    {time} | {address}
                </span>
                <div className='font-medium w-full mt-2 text-sm sm:text-base text-[rgb(var(--foreground-rgb))] whitespace-pre-line'>
                    {work}
                </div>
            </motion.div>
        </li>
    )
}


const Experiences = () => {
    const ref = useRef(null);
    const {scrollYProgress} = useScroll(
        {
            target: ref,
            offset: ["start end", "end center"]
        }
    )

    return (
        <div className='my-24'>
            <h2 className='font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-12 sm:mb-16 md:mb-24 w-full text-center'>
                <AnimatedText text="Experience" />
            </h2>

            <div ref={ref} className='w-[85%] mx-auto relative pb-30'>
                <motion.div 
                    style={{scaleY: scrollYProgress}}
                    className='absolute left-9 top-0 bottom-0 w-[4px] bg-[rgb(var(--foreground-rgb))] origin-top'
                />
                
                <ul className='w-full flex flex-col items-start justify-between ml-4'>
                    <Details 
                        position="Ph.D. Research Intern — Advanced Semiconductor Packaging" 
                        company="Intel Corporation"
                        companylink="https://www.intel.com"
                        time="May 2026 – Sep. 2026" 
                        address="Chandler, AZ"
                        work={`Problem: Understanding capillary-driven flow and interfacial behavior under extreme confinement in advanced semiconductor packaging.
                        Solution: Developed analytical and integral-based reduced-order models; examined macro- and mesoscale transport, assessed continuum validity through Knudsen-number analysis, and conducted lab-scale epoxy dispensing experiments.
                        Tools: Lattice Boltzmann Method (Palabos, UT-LBM), Surface Evolver, surface-energy minimization, level-set interface tracking, and arbitrary Lagrangian–Eulerian (ALE) moving meshes.
                        Outcomes: Developed complementary modeling and experimental workflows for confined multiphase transport and semiconductor assembly processes.`}
                    />

                    <Details 
                        position="Independent Scientific Software Developer" 
                        company="AminTopo"
                        companylink="https://github.com/Aminisazadeh/AminTopo"
                        time="2026" 
                        address="Independent Research & Development"
                        work={`Problem: Balancing heat-transfer performance and hydraulic pressure drop through optimal heat-sink architectures.
                        Solution: Independently developed AminTopo, a parallel, adjoint-based conjugate heat transfer (CHT) topology optimization framework for thermal-hydraulic systems with volumetric heat generation.
                        Tools: Python, FEniCSx/DOLFINx, PETSc, MPI, JAX, adjoint sensitivities, and the Method of Moving Asymptotes (MMA).
                        Outcomes: Mapped thermal-hydraulic Pareto fronts and developed reusable optimization workflows for advanced cooling design.`}
                    />

                    <Details 
                        position="Graduate Lecturer — Principles of Thermodynamics (MEEN 315-504)" 
                        company="Texas A&M University"
                        companylink="https://www.tamu.edu"
                        time="Jan. 2025 – May 2025" 
                        address="College Station, TX"
                        work={`Problem: Communicating fundamental thermodynamics and engineering judgment to undergraduate students.
                        Solution: Taught 62 students, developed course and computational learning materials, and led an EES problem-solving workshop.
                        Tools: Engineering Equation Solver (EES), MATLAB, Simulink, and NIST REFPROP.
                        Outcomes: Integrated first-principles modeling and engineering applications into thermodynamics education.`}
                    />

                    <Details 
                        position="Doctoral Researcher — ThermoMechanoSensing (TMS) for Morphing Microsurfaces" 
                        company="Energy Systems Laboratory (ESL), Texas A&M University"
                        companylink="https://esl.tamu.edu"
                        time="Jan. 2022 – Dec. 2026" 
                        address="College Station, TX"
                        work={`Problem: Mitigating stationary and migrating hotspots in high-heat-flux electronics while managing hydraulic performance.
                        Solution: Introduced ThermoMechanoSensing (TMS) for morphing microsurfaces; derived exact one-dimensional transient conduction solutions and coupled two-dimensional solid conduction with quasi-two-dimensional single-phase flow in evolving domains through a monolithic conjugate heat transfer (CHT) framework.
                        Tools: MATLAB, CFD/CHT modeling, analytical and reduced-order models, multiobjective free-form optimization, PID-based control, and high-fidelity numerical verification.
                        Findings: Mapped thermal-hydraulic Pareto fronts, achieving a 1.26 K hotspot peak reduction at the thermal endpoint. Developed PID-based amplitude control and 81 nondimensional regime maps for periodic heat loading and thickness actuation, identifying conditions that reduce peak temperatures at both slab faces.
                        Additional engineering research: Designed and validated a combustion test rig using 3D CAD, fabrication drawings, CNC support, assembly, DAQ, instrumentation, and root-cause redesign. Conducted data center commissioning in San Jose, including field testing, rack/plant thermal analysis, and HVAC optimization (21% lower energy use intensity and 30–70% energy savings).
                        Research outputs: Ph.D. dissertation (2026) and APS Division of Fluid Dynamics presentation (2024).`}
                    />

                    <Details 
                        position="Research Collaborator (Multiphase CFD)" 
                        company="Purdue University"
                        companylink="https://www.purdue.edu"
                        time="Apr. 2021 – Present" 
                        address="West Lafayette, IN"
                        work={`Problem: Modeling two-phase micro/nanochannel hotspot cooling and nonlinear interfacial dynamics.
                        Solution: Developed physics-informed neural network (PINN) models and studied asymmetric bubble collapse, jetting, interface reconstruction, and non-spherical particle rheology.
                        Tools: Python, Julia, OpenFOAM, ANSYS Fluent, FFT/wavelet mode decomposition, adaptive mesh refinement (AMR), and asymptotic time-marching (ATA).
                        Findings: Captured 5.6× strain and 3.3× stress amplification in rheology-informed interfacial analysis.`}
                    />

                    <Details 
                        position="Research Collaborator (Machine Learning)" 
                        company="Lawrence Berkeley National Laboratory"
                        companylink="https://www.lbl.gov"
                        time="Jan. 2021 – Apr. 2021" 
                        address="Berkeley, CA"
                        work={`Problem: Predicting thermal and power loads from mission-critical building data.
                        Solution: Developed ensemble machine learning and deep learning models for building energy and time-series prediction.
                        Tools: Python, scikit-learn, statistical data analysis, and time-series processing.
                        Findings: Achieved 99% reported prediction accuracy on the evaluated data.
                        Outcomes: Delivered a technical presentation and modeling framework.`}
                    />

                    <Details 
                        position="Molecular & Quantum-Level Simulation (Academic Research)" 
                        company="Texas A&M University"
                        companylink="https://www.tamu.edu"
                        time="2023 – Present" 
                        address="College Station, TX"
                        work={`Problem: Understanding molecular-scale transport, material response, and interfacial phenomena that complement continuum and mesoscale modeling.
                        Solution: Conducted molecular dynamics studies of interfacial interactions, adsorption, phase behavior, reactive bond reconfiguration, and free-energy profiles; used density functional theory to study molecular energetics, electron density, vibrations, and force-field parameterization.
                        Tools: LAMMPS, ReaxFF, Gaussian16, Quantum ESPRESSO, OVITO, VESTA, and weighted histogram analysis (WHAM).
                        Outcomes: Developed complementary academic multiscale simulation workflows for materials and interfacial transport.`}
                    />

                    <Details 
                        position="Electronics Cooling Design (Technical Project)" 
                        company="ANSYS Icepak"
                        companylink="#"
                        time="2022 – Present" 
                        address="Technical Project"
                        work={`Problem: Optimizing fan placement and heat sink architecture for RF amplifier enclosures under buoyancy constraints.
                        Solution: Developed conjugate heat transfer (CHT) models and executed Design-of-Experiments (DoE).
                        Tools: ANSYS Icepak, Workbench, and CFD-Post.
                        Findings: Identified optimal staggered fin arrays and fan configurations to minimize recirculation zones and hotspots.
                        Outcomes: Created end-to-end heat-sink design and evaluation workflows for system-level documentation.`}
                    />

                    <Details 
                        position="Quantum Algorithm Development (Academic Project)" 
                        company="Qiskit"
                        companylink="#"
                        time="Jan. 2023 – May 2023" 
                        address="Texas A&M University"
                        work={`Problem: Exploring quantum algorithms for graph and network flow problems.
                        Solution: Implemented Grover’s search and Bernstein–Vazirani algorithms for graph problems.
                        Tools: Python, Qiskit, and LaTeX.
                        Outcomes: Explored theoretical computational advantages and documented implementations of Shor’s algorithm and the Quantum Fourier Transform.`}
                    />

                    <Details 
                        position="Deep Learning (Academic Project)" 
                        company="Python / Google Colab"
                        companylink="#"
                        time="Jan. 2020 – Jul. 2020" 
                        address="Texas A&M University"
                        work={`Problem: Robustly recognizing dynamic hand gestures from video frames in real time.
                        Solution: Developed a deep learning model integrating LSTM layers with transfer learning.
                        Tools: Python, TensorFlow/Keras, and Google Colab.
                        Findings: Achieved over 90% accuracy on the evaluated 90,000-sample dataset.
                        Outcomes: Documented gesture recognition for human-computer interaction.`}
                    />

                    <Details 
                        position="Undergraduate Assistant Researcher" 
                        company="CFD Laboratory, IUST"
                        companylink="http://www.iust.ac.ir"
                        time="Sep. 2014 – 2017" 
                        address="Tehran, Iran"
                        work={`Problem: Characterizing transport and catalytic combustion in highly porous fibrous media.
                        Solution: Designed, fabricated, and analyzed a catalytic micro-combustor using fibrous porous media (89.7% porosity).
                        Tools: CATIA, ANSYS Fluent, MATLAB, experimental measurements, and numerical modeling.
                        Findings: Achieved a 1121 K flame temperature (6.7% deviation) and 91.3% model prediction accuracy.
                        Publications: Research published in Energy (2022).`}
                    />
                </ul>
            </div>
        </div>
    )
}

export default Experiences
