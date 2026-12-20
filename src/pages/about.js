import AnimatedText from '@/components/AnimatedText'
import Layout from '@/components/Layout'
import Head from 'next/head'
import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import profilePic from "../../public/images/profile/personal_photo_noBg.png"
import { useInView, useMotionValue, useSpring } from 'framer-motion'
import Skills from '@/components/Skills'
import Experiences from '@/components/Experiences'
import Education from '@/components/Education'
import Honors from '@/components/Honors'
import TransitionEffect from '@/components/TransitionEffect'

const AnimatedNumbers = ({ value }) => {
  const ref = useRef(null)

  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { duration: 3000 })
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, value, motionValue])

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      if (ref.current && latest.toFixed(0) <= value) {
        ref.current.textContent = latest.toFixed(0)
      }
    })

    return () => unsubscribe()
  }, [springValue, value])

  return <span ref={ref}></span>
}

const About = () => {
  return (
    <>
      <Head>
        <title>Portfolio | About Page</title>
        <meta
          name="description"
          content="Professional background of Amin Isazadeh, Ph.D. in Mechanical Engineering, specializing in multiscale physics, advanced semiconductor packaging, thermal-fluid sciences, and computational engineering."
        />
      </Head>

      <TransitionEffect />
      
      <main className='flex w-full flex-col items-center justify-center'>
        <Layout className='pt-10 md:pt-16'>
          <AnimatedText
            text="Passion Fuels Purpose!"
            className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-10 md:mb-16'
          />

          <div className='grid w-full grid-cols-1 gap-10 md:gap-12 lg:grid-cols-8 xl:grid-cols-12 xl:gap-16 lg:items-center'>
            
            {/* Biography Section */}
            <div className='lg:col-span-5 xl:col-span-5 flex flex-col items-start justify-start order-2 lg:order-1'>
              <h2 className='mb-4 text-lg font-bold uppercase'>Biography</h2>

              <p className='font-medium text-base leading-relaxed'>
                I hold a Ph.D. in Mechanical Engineering from Texas A&amp;M University, with doctoral research
                experience at Intel in advanced semiconductor packaging. My expertise lies at the intersection of
                multiscale physics, thermal-fluid sciences, computational engineering, and intelligent design,
                with applications ranging from fundamental physical phenomena to next-generation electronics and
                energy systems.
              </p>

              <p className='font-medium my-4 text-base leading-relaxed'>
                My doctoral research introduced ThermoMechanoSensing (TMS), a sensing-to-actuation paradigm for
                adaptive thermal management. At Intel, my research explored capillary-driven flows under extreme
                confinement and multiscale modeling for semiconductor packaging. Across my research, I integrate
                analytical, continuum, mesoscale, molecular, and quantum-level modeling with experimental
                validation, scientific computing, optimization, and artificial intelligence.
              </p>

              <p className='font-medium text-base leading-relaxed'>
                Beyond research, my experience includes university-level teaching, interdisciplinary
                collaboration, and the development of computational frameworks and scientific software. I am
                committed to continuous learning, exploring emerging technologies, and developing innovative
                engineering solutions that contribute to a more intelligent, energy-efficient, and sustainable
                future.
              </p>
            </div>

            {/* Profile Image */}
            <div className='lg:col-span-3 xl:col-span-4 relative w-full max-w-sm md:max-w-md lg:max-w-full mx-auto order-1 lg:order-2 rounded-2xl p-4 sm:p-6 md:p-8'>
              <div className='absolute top-0 -right-2 md:-right-3 -z-10 w-[102%] h-[103%] rounded-[2rem]' />
              <Image
                src={profilePic}
                alt="Amin Isazadeh"
                className='w-full h-auto rounded-2xl'
                priority
              />
            </div>

            {/* Statistics Section */}
            <div className='lg:col-span-8 xl:col-span-3 flex flex-col sm:flex-row lg:flex-row xl:flex-col items-center justify-between gap-8 order-3'>
              <div className='flex flex-col items-center justify-center'>
                <span className='inline-block text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-7xl font-bold'>
                  <AnimatedNumbers value={20} />+
                </span>
                <h2 className='text-base sm:text-lg md:text-xl font-medium capitalize text-center'>
                  Publications&nbsp;&amp;&nbsp;Presentations
                </h2>
              </div>

              <div className='flex flex-col items-center justify-center'>
                <span className='inline-block text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-7xl font-bold'>
                  <AnimatedNumbers value={10} />+
                </span>
                <h2 className='text-base sm:text-lg md:text-xl font-medium capitalize text-center'>
                  Awards&nbsp;&amp;&nbsp;Honors
                </h2>
              </div>

              <div className='flex flex-col items-center justify-center'>
                <span className='inline-block text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-7xl font-bold'>
                  <AnimatedNumbers value={4} />+
                </span>
                <h2 className='text-base sm:text-lg md:text-xl font-medium capitalize text-center'>
                  Years&nbsp;of&nbsp;Experience
                </h2>
              </div>
            </div>
          </div>

          <div className='w-full h-1 bg-zinc-400/30 dark:bg-zinc-600/30 my-10 rounded-full' />

          <Skills />

          <div className='w-full h-1 bg-zinc-400/30 dark:bg-zinc-600/30 my-10 rounded-full' />

          <Honors variant="full" />

          <div className='w-full h-1 bg-zinc-400/30 dark:bg-zinc-600/30 my-10 rounded-full' />

          <Education />

          <div className='w-full h-1 bg-zinc-400/30 dark:bg-zinc-600/30 my-10 rounded-full' />

          <Experiences />
        </Layout>
      </main>
    </>
  )
}

export default About
