"use client"

import es from "@/i18n/es.json"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"

const links = [
    { href: "/", label: es.navbar.home },
    { href: "/gallery", label: es.navbar.gallery },
    { href: "/history", label: es.navbar.story },
    { href: "/little-things", label: es.navbar.littleThings },
]

export default function Navbar() {
    // null outside a Next router (e.g. design previews): nothing is marked active.
    const pathname = usePathname()
    const currentIndex = links.findIndex((link) => link.href === pathname)

    // The links read as a path through the museum: a link to the right
    // slides the page forward, one to the left slides it back.
    function directionTo(index: number): string[] | undefined {
        if (currentIndex === -1 || index === currentIndex) return undefined
        return [index > currentIndex ? "nav-forward" : "nav-back"]
    }

    // On narrow screens the links scroll sideways: keep the current one in view.
    const listRef = useRef<HTMLUListElement>(null)
    useEffect(() => {
        const list = listRef.current
        const active = list?.querySelector<HTMLElement>('[aria-current="page"]')
        if (!list || !active || list.scrollWidth <= list.clientWidth) return
        list.scrollLeft = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2
    }, [pathname])

    return (
        <nav
            aria-label="Principal"
            style={{ viewTransitionName: "site-header" }}
            className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 px-6 sm:px-12 py-5 border-b border-wall-line"
        >
            <Link
                href="/"
                transitionTypes={directionTo(0)}
                className="font-display text-xl tracking-tight text-ink"
            >
                {es.site.name}
            </Link>
            <ul
                ref={listRef}
                className="relative flex items-center gap-6 sm:gap-9 max-w-full overflow-x-auto [scrollbar-width:none] -m-1.5 p-1.5 list-none whitespace-nowrap"
            >
                {links.map(({ href, label }, index) => {
                    const isActive = pathname === href
                    return (
                        <li key={href}>
                            <Link
                                href={href}
                                transitionTypes={directionTo(index)}
                                aria-current={isActive ? "page" : undefined}
                                className={`relative inline-block py-2 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-200 after:absolute after:left-0 after:right-0 after:-bottom-px after:h-px after:bg-gold after:origin-left after:transition-transform after:duration-200 after:ease-(--ease-out) motion-reduce:after:transition-none ${isActive
                                    ? "text-gold after:scale-x-100"
                                    : "text-ink-soft hover:text-ink after:scale-x-0 hover:after:scale-x-100"
                                    }`}
                            >
                                {label}
                            </Link>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}
