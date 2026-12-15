/**
 * Ritmo das animações decorativas durante a rolagem.
 *
 * Enquanto a página rola, cada laço decorativo (aurora, cérebro, grade de pontos, brilhos)
 * desenha no máximo a ~30 quadros por segundo, deixando a GPU livre para a rolagem.
 * Parada a rolagem, voltam ao ritmo normal. Visualmente é igual; só some o tranco.
 */
const SCROLL_IDLE_MS = 160;
const SCROLL_FRAME_MS = 32;

let lastScroll = -Infinity;
let installed = false;

function install() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  window.addEventListener(
    "scroll",
    () => {
      lastScroll = performance.now();
    },
    { passive: true, capture: true },
  );
}

/** Cria um marcador por animação. Chamar no início de cada quadro: true = pular este quadro. */
export function createScrollPacer() {
  install();
  let lastDraw = -Infinity;
  return (now: number) => {
    if (now - lastScroll < SCROLL_IDLE_MS && now - lastDraw < SCROLL_FRAME_MS) return true;
    lastDraw = now;
    return false;
  };
}
