import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation as useRouterLocation } from 'react-router-dom'
import { findGroup, NAV_GROUPS } from '../utils/nav'

/** Menú principal: un desplegable por grupo de páginas. Se cierra al elegir
 * una página, con Escape, al hacer clic afuera o al salir con Tab. */
export function NavMenu() {
  const { pathname, search } = useRouterLocation()
  const [openLabel, setOpenLabel] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const activeGroup = findGroup(pathname)

  useEffect(() => {
    if (openLabel === null) return
    function handleMouseDown(event: MouseEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpenLabel(null)
    }
    document.addEventListener('mousedown', handleMouseDown)
    return () => document.removeEventListener('mousedown', handleMouseDown)
  }, [openLabel])

  return (
    <nav
      ref={navRef}
      className="nav-menu"
      aria-label="Páginas"
      onBlur={(event) => {
        // Sin destino (relatedTarget null) puede ser un clic en el propio
        // menú: en Safari los botones y enlaces no toman el foco.
        const next = event.relatedTarget
        if (next && !event.currentTarget.contains(next)) setOpenLabel(null)
      }}
    >
      {NAV_GROUPS.map((group) => {
        const isOpen = openLabel === group.label
        return (
          <div
            key={group.label}
            className="nav-group"
            onKeyDown={(event) => {
              if (event.key !== 'Escape' || !isOpen) return
              setOpenLabel(null)
              event.currentTarget.querySelector('button')?.focus()
            }}
          >
            <button
              type="button"
              className="nav-trigger"
              data-active={group === activeGroup}
              aria-expanded={isOpen}
              onClick={() => setOpenLabel(isOpen ? null : group.label)}
            >
              {group.label}
              <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
                <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            {isOpen && (
              <div className="nav-panel">
                {group.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={{ pathname: item.to, search }}
                    end={item.to === '/'}
                    className="nav-link"
                    onClick={() => setOpenLabel(null)}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )
}
