"use client" // this is a client component
import React from "react"
import Image from "next/image"
import { Link } from "react-scroll"
import { HiArrowDown } from "react-icons/hi"
import { projects } from "@/data/projects"

const hasProjects = projects.length > 0

const HeroSection = () => {
  return (
    <section id='home'>
      <div className='flex flex-col text-center items-center justify-center motion-safe:animate-fadeIn my-10 py-16 sm:py-32 md:py-48 md:flex-row md:space-x-4 md:text-left'>
        <div className='relative md:mt-2 md:w-1/2 flex justify-center'>
          <div className='absolute inset-0 rounded-full bg-violet-200 dark:bg-violet-900/30 blur-3xl -z-10' />
          <Image
            src='/profile.webp'
            alt='Jesus Torres profile photo'
            width={325}
            height={325}
            priority
            className='rounded-full shadow-2xl'
          />
        </div>
        <div className='md:mt-2 md:w-3/5'>
          <h1 className='text-4xl font-bold mt-6 md:mt-0 md:text-7xl'>
            Hi, I&#39;m Jesus!
          </h1>
          <p className='text-lg mt-4 mb-6 md:text-2xl'>
            I&#39;m a{" "}
            <span className='font-semibold text-violet-600 cursor-pointer'>
              Software Engineer{" "}
            </span>
            based in Barcelona, Spain. When I&#39;m not doing software I&#39;m doing
            sports.
          </p>
          <Link
            to={hasProjects ? "projects" : "experience"}
            className='text-neutral-100 font-semibold px-6 py-3 bg-violet-600 rounded-sm shadow-sm hover:bg-violet-700 cursor-pointer'
            activeClass='active'
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
          >
            {hasProjects ? "Projects" : "Experience"}
          </Link>
        </div>
      </div>
      <div className='flex flex-row items-center text-center justify-center cursor-pointer'>
        <Link
          to='about'
          activeClass='active'
          spy={true}
          smooth={true}
          offset={-100}
          duration={500}
        >
          <HiArrowDown size={35} className='motion-safe:animate-bounce' />
        </Link>
      </div>
    </section>
  )
}

export default HeroSection
