import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router'

/*
 * Fades each page in from black. Keyed on the pathname so moving between
 * case studies (same route, different slug) animates too. The short delay
 * gives WebGL backgrounds a moment to draw their first frame before the
 * page becomes visible, so the setup never shows.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
    const { pathname } = useLocation()

    // start each page at the top instead of the previous page's scroll position
    useLayoutEffect(() => {
        window.scrollTo(0, 0)
    }, [pathname])

    return (
        <div key={pathname} className="page-enter">
            {children}
        </div>
    )
}
