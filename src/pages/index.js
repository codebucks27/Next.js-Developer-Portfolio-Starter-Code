import Head from 'next/head'
import Image from 'next/image'
import { Inter } from 'next/font/google'
import styles from '@/styles/Home.module.css'
import { ProcessorIcon, EnergyIcon, AtomIcon, NeuralIcon, LinkArrow } from "../components/Icons";
import Link from "next/link";
import AnimatedText from '@/components/AnimatedText';
import Honors from '@/components/Honors';
import ServiceHighlights from '@/components/ServiceHighlights';
import TransitionEffect from '@/components/TransitionEffect';

const inter = Inter({ subsets: ['latin'] })

export default function Home() {
  return (
    <>
      <Head>
        <title>Portfolio | Home</title>
        <meta name="description" content="Research and Engineering Portfolio" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <TransitionEffect />
      <main className={styles.main}>
        <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-6xl gap-3 mb-16">
          <Image
            src="/images/profile/personal_photo_artistic.png"
            alt="Artistic Profile Photo"
            width={500}
            height={500}
            priority
          />
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div>
              <AnimatedText text="Bridging Physics with Intelligent Design" className='text-3xl'/>
              <div className="w-full h-[4px] bg-zinc-600 mb-6 opacity-50"></div>
            </div>

            <p className={`${inter.className} text-medium opacity-80 max-w-xl leading-relaxed mb-2`}>
              Driven by a passion for discovery, I hold a Ph.D. in Mechanical Engineering from Texas A&M University, with doctoral research experience at Intel in advanced semiconductor packaging. My expertise spans electronics cooling and multiscale multiphysics, bridging quantum, molecular, mesoscale, and continuum physics through analytical modeling, high-fidelity simulations, experiments, optimization, and artificial intelligence. I am always eager to explore emerging technologies, develop innovative computational tools, and push the boundaries of science and engineering—from fundamental physical phenomena to intelligent and adaptive engineering systems—to help build a more efficient and sustainable future.
            </p>

            <div className='flex items-center self-center md:self-start mt-2 gap-6'>
              <Link 
                href="https://www.linkedin.com/in/aminisazadeh/"
                target="_blank"
                className='flex items-center 
                bg-transparent 
                text-[rgb(var(--foreground-rgb))]
                p-2.5 px-6 rounded-lg text-lg font-semibold 
                border-2 border-solid border-[rgb(var(--foreground-rgb))] 
                transition-all duration-300'
              >
                Resume <LinkArrow className="w-6 ml-2 fill-current"/>
              </Link>
              <Link
                href="mailto:amin.isazadeh@tamu.edu" 
                target="_blank" 
                className="ml-4 text-lg font-medium capitalize text-[rgb(var(--foreground-rgb))] !underline underline-offset-8 decoration-[2px] hover:opacity-70 transition-all"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
        
        <div className={styles.grid}>
          <Link href="/projects#advanced-electronics" className={`${styles.card} text-center`}>
            <h2 className={`${inter.className} flex items-center justify-center gap-2 whitespace-nowrap text-center`}>
              <ProcessorIcon className="!w-7 shrink-0" />
              <span>Advanced Electronics</span>
            </h2>
            <p className={`${inter.className} text-center`}>
              Advanced semiconductor packaging, electronics cooling, and thermal-fluid optimization.
            </p>
          </Link>

          <Link href="/projects#energy-sustainability" className={`${styles.card} text-center`}>
            <h2 className={`${inter.className} flex items-center justify-center gap-2 whitespace-nowrap text-center`}>
              <EnergyIcon className="!w-7 text-green-500 shrink-0" />
              <span>Energy and Sustainability</span>
            </h2>
            <p className={`${inter.className} text-center`}>
              Optimizing data center cooling and evaluating energy commissioning efficiency.
            </p>
          </Link>

          <Link href="/projects#physics-fundamentals" className={`${styles.card} text-center`}>
            <h2 className={`${inter.className} flex items-center justify-center gap-2 whitespace-nowrap text-center`}>
              <AtomIcon className="!w-7 text-blue-400 shrink-0" />
              <span>Physics Fundamentals</span>
            </h2>
            <p className={`${inter.className} text-center`}>
              Multiscale physics spanning quantum, molecular, mesoscale, and continuum phenomena.
            </p>
          </Link>

          <Link href="/projects#machine-learning-ai" className={`${styles.card} text-center`}>
            <h2 className={`${inter.className} flex items-center justify-center gap-2 whitespace-nowrap text-center`}>
              <NeuralIcon className="!w-7 text-purple-500 shrink-0" />
              <span>Machine Learning and AI</span>
            </h2>
            <p className={`${inter.className} text-center`}>
              Applying FDD, PINNs, and Quantum Algorithms to optimize complex systems.
            </p>
          </Link>
        </div>

        <div className="w-full max-w-6xl mt-16">
          <Honors variant="featured" />
        </div>

        <div className="w-full max-w-6xl mt-16">
          <ServiceHighlights />
        </div>
      </main>
    </>
  )
}
