import { ViewTransition, type ReactNode } from "react"

const directional = {
    "nav-forward": "nav-forward",
    "nav-back": "nav-back",
    default: "none",
}

/**
 * Wraps a page so it slides in the direction of travel on navigation
 * (classes in globals.css). Navigations without a type (browser back,
 * refresh) swap instantly. Goes in each page.tsx, not the layout:
 * layouts persist, so their enter/exit never fire.
 */
export function PageTransition({ children }: { children: ReactNode }) {
    return (
        <ViewTransition enter={directional} exit={directional} default="none">
            {children}
        </ViewTransition>
    )
}
