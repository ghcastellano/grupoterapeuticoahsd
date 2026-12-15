import { gsap } from "gsap";

/** Ritmo padrão do relógio do GSAP (1000/240 ms entre quadros). */
const GSAP_DEFAULT_FPS = 240;
const SCROLL_FPS = 30;
const SCROLL_IDLE_MS = 160;

/**
 * Enquanto a página rola, as animações do GSAP (blocos que aparecem, texto que acende,
 * letras do título) avançam a ~30 quadros por segundo, deixando a GPU livre para a rolagem.
 * Parada a rolagem, voltam ao ritmo normal. Devolve a função de limpeza.
 */
export function paceGsapWhileScrolling() {
  let timer = 0;
  let slow = false;

  const restore = () => {
    slow = false;
    gsap.ticker.fps(GSAP_DEFAULT_FPS);
  };

  const onScroll = () => {
    if (!slow) {
      slow = true;
      gsap.ticker.fps(SCROLL_FPS);
    }
    window.clearTimeout(timer);
    timer = window.setTimeout(restore, SCROLL_IDLE_MS);
  };

  window.addEventListener("scroll", onScroll, { passive: true, capture: true });
  return () => {
    window.removeEventListener("scroll", onScroll, { capture: true });
    window.clearTimeout(timer);
    restore();
  };
}
