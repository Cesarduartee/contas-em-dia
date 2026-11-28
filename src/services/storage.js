const STORAGE_KEY = 'contas-em-dia:v1'
const EMPTY_STATE = { created: [], changes: {}, removed: [] }

/** Lê as alterações do usuário gravadas no navegador (sobre o JSON de exemplo). */
export function readStoredState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? { ...EMPTY_STATE, ...JSON.parse(raw) } : { ...EMPTY_STATE }
  } catch {
    return { ...EMPTY_STATE }
  }
}

export function writeStoredState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    throw new Error('Não foi possível salvar os dados neste navegador.')
  }
}

export function clearStoredState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* sem armazenamento disponível: nada a limpar */
  }
}
