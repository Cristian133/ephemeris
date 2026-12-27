import type { ReactNode } from 'react'

/** Introducción de una página: una o dos frases a la vista y, si hace falta,
 * el detalle (método, precisión, límites) en un desplegable. Las advertencias
 * que cambian cómo se lee el dato van en `children`, no en `details`. */
export function PageIntro({
  children,
  details,
  detailsLabel = 'Precisión y límites',
}: {
  children: ReactNode
  details?: ReactNode
  detailsLabel?: string
}) {
  return (
    <div className="page-intro">
      <p>{children}</p>
      {details && (
        <details>
          <summary>{detailsLabel}</summary>
          {details}
        </details>
      )}
    </div>
  )
}
