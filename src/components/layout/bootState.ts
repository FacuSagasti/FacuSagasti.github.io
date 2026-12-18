export const BOOT_DURATION_MS = 1200
const STORAGE_KEY = 'boot-seen'

export function bootAlreadySeen(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function markBootSeen(): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    /* storage bloqueado: no pasa nada */
  }
}
