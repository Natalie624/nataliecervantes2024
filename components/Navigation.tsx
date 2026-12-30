"use client"
import { NavLinks } from '@/constants'
import { usePathname } from 'next/navigation'
import Link from "next/link";
import React, { useEffect, useState, useSyncExternalStore } from 'react'
import Transition from './Transition';

const noSubscribe = () => () => {}

const Navigation = () => {
    const path = usePathname()
    // The last page whose transition has finished. While it differs from the current page, the transition plays.
    const [settledPath, setSettledPath] = useState("/")
    // False in the pre-built HTML, so the transition never covers a page before the site's JavaScript has loaded.
    const hydrated = useSyncExternalStore(noSubscribe, () => true, () => false)
    const isRouting = hydrated && settledPath !== path

    useEffect(() => {
        if(!isRouting) return
        const timeout = setTimeout(() => setSettledPath(path), 1200)
        return () => clearTimeout(timeout)
    }, [isRouting, path])


  return (
    <>
      {isRouting && <Transition />}

      <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
        {NavLinks.map((nav) => {
          // Current page: exact match, or a sub-page of this section.
          const isActive = path === nav.link || path.startsWith(`${nav.link}/`)
          return (
            <Link
              key={nav.name}
              href={nav.link}
              aria-current={isActive ? "page" : undefined}
              className={`group relative flex items-center gap-2 rounded-lg px-3 py-2 text-[15px] font-medium transition-colors
                focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-violet-950
                ${isActive ? "text-white" : "text-white/75 hover:text-white hover:bg-white/5"}`}
            >
              <nav.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              {/* Label shows from small tablets up; phones get icon-only, but screen readers always hear it */}
              <span className="sr-only sm:not-sr-only">{nav.label}</span>
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-3 -bottom-0.5 h-[3px] rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 transition-opacity duration-200
                  ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40"}`}
              />
            </Link>
          )
        })}
      </nav>
    </>
  )
}

export default Navigation
