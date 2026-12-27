export interface NavItem {
  to: string
  label: string
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

/** Páginas de la app agrupadas por tema, en el orden del menú. */
export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Sol',
    items: [
      { to: '/', label: 'Horas de sol' },
      { to: '/trayectoria', label: 'Trayectoria' },
      { to: '/mediodia', label: 'Mediodía' },
      { to: '/irradiancia', label: 'Irradiancia' },
      { to: '/crepusculos', label: 'Crepúsculos' },
      { to: '/estaciones', label: 'Estaciones' },
      { to: '/panel', label: 'Panel solar' },
    ],
  },
  {
    label: 'Luna y calendario',
    items: [
      { to: '/luna', label: 'Luna' },
      { to: '/eclipses', label: 'Eclipses' },
      { to: '/mareas', label: 'Mareas' },
      { to: '/pascua', label: 'Pascua' },
    ],
  },
  {
    label: 'Clima',
    items: [
      { to: '/lluvia', label: 'Lluvia' },
      { to: '/nubosidad', label: 'Nubosidad' },
      { to: '/sol-real', label: 'Sol real' },
      { to: '/radiacion-real', label: 'Radiación real' },
    ],
  },
]

/** Grupo al que pertenece una ruta, o `null` si no está en el menú. */
export function findGroup(pathname: string): NavGroup | null {
  const path = pathname.replace(/\/+$/, '') || '/'
  return NAV_GROUPS.find((group) => group.items.some((item) => item.to === path)) ?? null
}
