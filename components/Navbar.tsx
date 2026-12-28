"use client" // this is a client component
import React from "react"
import { useState } from "react"
import { Link } from "react-scroll"
import { useTheme } from "next-themes"
import { RiMoonFill, RiSunLine } from "react-icons/ri"
import { IoMdMenu, IoMdClose } from "react-icons/io"
import { projects } from "@/data/projects"

interface NavItem {
  label: string
  page: string
}

const NAV_ITEMS: Array<NavItem> = [
  {
    label: "Home",
    page: "home",
  },
  {
    label: "About",
    page: "about",
  },
  {
    label: "Experience",
    page: "experience",
  },
  ...(projects.length > 0 ? [{ label: "Projects", page: "projects" }] : []),
]

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme()
  const [navbar, setNavbar] = useState(false)
  return (
    <header className='w-full mx-auto  px-4 fixed top-0 z-50 shadow-sm bg-white dark:bg-stone-900 dark:border-b dark:border-stone-600'>
      <div className='justify-between md:items-center md:flex'>
        <div>
          <div className='flex items-center justify-between py-3 md:py-5 md:block cursor-pointer'>
            <Link to='home'>
              <div className='container flex items-center space-x-2'>
                <span className='text-2xl font-bold'>Jesus Torres</span>
              </div>
            </Link>
            <div className='md:hidden'>
              <button
                className='p-2 text-gray-700 rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-violet-600 focus:border-gray-400 focus:border'
                onClick={() => setNavbar(!navbar)}
                aria-label={navbar ? "Close menu" : "Open menu"}
                aria-expanded={navbar}
              >
                {navbar ? <IoMdClose size={30} /> : <IoMdMenu size={30} />}
              </button>
            </div>
          </div>
        </div>

        <div>
          <div
            className={`flex-1 justify-self-center pb-3 mt-8 md:block md:pb-0 md:mt-0 ${
              navbar ? "block" : "hidden"
            }`}
          >
            <div className='items-center justify-center space-y-8 md:flex md:space-x-6 md:space-y-0'>
              {NAV_ITEMS.map((item, idx) => {
                return (
                  <Link
                    key={idx}
                    to={item.page}
                    className={
                      "block lg:inline-block text-neutral-900 cursor-pointer hover:text-neutral-500 dark:text-neutral-100"
                    }
                    activeClass='active'
                    spy={true}
                    smooth={true}
                    offset={-100}
                    duration={500}
                    onClick={() => setNavbar(false)}
                  >
                    {item.label}
                  </Link>
                )
              })}
              <button
                onClick={() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                }
                className='bg-slate-100 p-2 rounded-xl focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-violet-600'
                aria-label='Toggle light and dark mode'
              >
                <RiSunLine size={25} color='black' className='hidden dark:block' />
                <RiMoonFill size={25} className='dark:hidden' />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
