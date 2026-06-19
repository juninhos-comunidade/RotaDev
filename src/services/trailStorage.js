// Guarda a trilha gerada (pela IA) para que ela sobreviva à navegação e ao reload,
// e possa ser exibida no Dashboard. Simples, baseado em localStorage.
const STORAGE_KEY = "rotadev:currentTrail";

export function saveTrail(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Não foi possível salvar a trilha:", error);
  }
}

export function loadTrail() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error("Não foi possível carregar a trilha salva:", error);
    return null;
  }
}

export function clearTrail() {
  localStorage.removeItem(STORAGE_KEY);
}
