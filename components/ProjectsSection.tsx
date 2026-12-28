import React from "react"
import Image from "next/image"
import Link from "next/link"
import SlideUp from "./SlideUp"
import { BsGithub, BsArrowUpRightSquare } from "react-icons/bs"
import { projects } from "@/data/projects"

const ProjectsSection = () => {
  if (projects.length === 0) return null

  return (
    <section id='projects' className='mt-28'>
      <h2 className='my-10 text-center font-bold text-4xl'>
        Personal Projects
        <hr className='w-6 h-1 mx-auto my-4 bg-violet-600 border-0 rounded-sm'></hr>
      </h2>
      <p className='text-center text-neutral-600 dark:text-neutral-400 mb-10'>
        Things I have built in my free time.
      </p>

      <div
        className={`grid gap-10 ${
          projects.length === 1 ? "mx-auto max-w-lg" : "md:grid-cols-2"
        }`}
      >
        {projects.map((project) => (
          <SlideUp key={project.name}>
            <article className='flex flex-col h-full overflow-hidden rounded-xl shadow-xl bg-white dark:bg-stone-900 dark:border dark:border-stone-700'>
              <div className='relative aspect-video bg-violet-100 dark:bg-violet-900/30'>
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.name} screenshot`}
                    fill
                    className='object-cover'
                  />
                ) : (
                  <div
                    aria-hidden='true'
                    className='flex h-full items-center justify-center p-6 text-center text-3xl font-bold text-violet-600 dark:text-violet-300'
                  >
                    {project.name}
                  </div>
                )}
              </div>
              <div className='flex flex-col grow p-6'>
                <h3 className='text-2xl font-bold mb-2'>{project.name}</h3>
                <p className='leading-7 text-neutral-600 dark:text-neutral-400'>
                  {project.description}
                </p>
                <div className='flex flex-wrap mt-2 mb-6'>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className='bg-gray-200 px-3 py-1 mr-2 mt-2 text-sm text-gray-500 rounded-sm font-semibold'
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className='flex flex-row mt-auto space-x-4'>
                  {project.github && (
                    <Link
                      href={project.github}
                      target='_blank'
                      aria-label={`${project.name} GitHub repository`}
                    >
                      <BsGithub
                        size={30}
                        className='hover:-translate-y-1 transition-transform cursor-pointer hover:text-violet-600'
                      />
                    </Link>
                  )}
                  {project.link && (
                    <Link
                      href={project.link}
                      target='_blank'
                      aria-label={`Visit ${project.name}`}
                    >
                      <BsArrowUpRightSquare
                        size={30}
                        className='hover:-translate-y-1 transition-transform cursor-pointer hover:text-violet-600'
                      />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          </SlideUp>
        ))}
      </div>
    </section>
  )
}

export default ProjectsSection
