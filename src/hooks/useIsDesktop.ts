import { useMediaQuery } from './useMediaQuery'

/** Desktop = puntero fino (mouse) y ancho ≥ 1024px. */
export function useIsDesktop(): boolean {
  return useMediaQuery('(pointer: fine) and (min-width: 1024px)')
}
