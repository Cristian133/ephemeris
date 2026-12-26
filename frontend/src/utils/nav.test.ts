import { describe, expect, it } from 'vitest'
import { findGroup, NAV_GROUPS } from './nav'

describe('findGroup', () => {
  it('encuentra el grupo de cada página', () => {
    for (const group of NAV_GROUPS) {
      for (const item of group.items) expect(findGroup(item.to)).toBe(group)
    }
  })

  it('la raíz es de Sol y no captura otras rutas', () => {
    expect(findGroup('/')?.label).toBe('Sol')
    expect(findGroup('/lluvia')?.label).toBe('Clima')
  })

  it('ignora la barra final', () => {
    expect(findGroup('/luna/')?.label).toBe('Luna y calendario')
  })

  it('devuelve null para una ruta desconocida', () => {
    expect(findGroup('/no-existe')).toBeNull()
  })
})
