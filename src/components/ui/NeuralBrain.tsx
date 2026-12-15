"use client";

import { useEffect, useRef } from "react";
import { brainPoints } from "@/lib/brain-data";
import { createScrollPacer } from "@/lib/scrollPacing";

/**
 * O cérebro da marca da Letícia como uma rede de neurônios em 3D.
 * Os pontos vêm de dentro do contorno real do ícone (com o Ψ como vazio),
 * ganham profundidade e trocam sinais o tempo todo: "mentes que nunca desligam".
 * Canvas 2D com projeção manual, sem biblioteca 3D.
 */

type Pulse = { a: number; b: number; t: number; v: number };

const SAGE = [127, 168, 140] as const;
const MIST = [168, 197, 184] as const;
const CREAM = [250, 249, 246] as const;

function rgba(c: readonly [number, number, number], a: number) {
  return `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;
}

function buildEdges(pts: number[][], k: number) {
  const n = pts.length;
  const seen = new Set<number>();
  const edges: [number, number][] = [];
  const adj: number[][] = Array.from({ length: n }, () => []);
  const d2 = new Float32Array(n);
  const order = new Int32Array(n);
  for (let a = 0; a < n; a++) {
    for (let b = 0; b < n; b++) {
      const dx = pts[a][0] - pts[b][0];
      const dy = pts[a][1] - pts[b][1];
      const dz = pts[a][2] - pts[b][2];
      d2[b] = a === b ? Infinity : dx * dx + dy * dy + dz * dz;
      order[b] = b;
    }
    // seleção parcial dos k mais próximos
    for (let i = 0; i < k; i++) {
      let best = i;
      for (let j = i + 1; j < n; j++) if (d2[order[j]] < d2[order[best]]) best = j;
      const tmp = order[i];
      order[i] = order[best];
      order[best] = tmp;
      const b = order[i];
      const key = a < b ? a * 4096 + b : b * 4096 + a;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push([a, b]);
      adj[a].push(b);
      adj[b].push(a);
    }
  }
  return { edges, adj };
}

export function NeuralBrain({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const small = window.matchMedia("(max-width: 1023px)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);

    const pts = brainPoints.slice(0, small ? 300 : 560);
    const n = pts.length;
    const { edges, adj } = buildEdges(pts, small ? 2 : 3);

    const px = new Float32Array(n);
    const py = new Float32Array(n);
    const pd = new Float32Array(n); // profundidade 0 (fundo) a 1 (frente)
    const flash = new Float32Array(n);
    const BUCKETS = 6;
    const TAU = Math.PI * 2;
    const edgeBuckets: number[][] = Array.from({ length: BUCKETS }, () => []);
    const nodeBuckets: number[][] = Array.from({ length: BUCKETS }, () => []);
    const hot: number[] = [];

    const pulseCount = reduced ? 0 : small ? 7 : 14;
    const pulses: Pulse[] = [];
    let seed = 11;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const newPulse = (from?: number, avoid?: number): Pulse => {
      const a = from ?? Math.floor(rnd() * n);
      const options = adj[a].filter((b) => b !== avoid);
      const b = options.length ? options[Math.floor(rnd() * options.length)] : adj[a][0] ?? a;
      return { a, b, t: 0, v: 1.6 + rnd() * 1.4 };
    };
    for (let i = 0; i < pulseCount; i++) {
      const p = newPulse();
      p.t = rnd();
      pulses.push(p);
    }

    let w = 0;
    let h = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let time = rnd() * 100;
    let last = 0;
    let raf = 0;
    let visible = true;
    let lastDraw = 0;
    const minFrame = small ? 1000 / 30 : 1000 / 48;

    const draw = (yaw: number, pitch: number) => {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const R = Math.min(w, h) * 0.46;
      const cx = w / 2;
      const cyy = h / 2;
      const f = 2.8;
      for (let i = 0; i < n; i++) {
        const [x0, y0, z0] = pts[i];
        // gira em Y (yaw) e depois em X (pitch)
        const x1 = x0 * cy + z0 * sy;
        const z1 = -x0 * sy + z0 * cy;
        const y2 = y0 * cp - z1 * sp;
        const z2 = y0 * sp + z1 * cp;
        const s = f / (f - z2);
        px[i] = cx + x1 * R * s;
        py[i] = cyy + y2 * R * s;
        pd[i] = (z2 + 1) / 2;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      ctx.lineWidth = 1;

      // ligações agrupadas por faixa de opacidade (poucas chamadas de stroke por quadro)
      for (let k = 0; k < BUCKETS; k++) edgeBuckets[k].length = 0;
      for (let e = 0; e < edges.length; e++) {
        const [a, b] = edges[e];
        const d = (pd[a] + pd[b]) / 2;
        const glow = Math.max(flash[a], flash[b]);
        const alpha = 0.07 + d * d * 0.28 + glow * 0.35;
        edgeBuckets[Math.min(BUCKETS - 1, Math.floor((alpha / 0.7) * BUCKETS))].push(e);
      }
      for (let k = 0; k < BUCKETS; k++) {
        const list = edgeBuckets[k];
        if (!list.length) continue;
        ctx.strokeStyle = rgba(MIST, ((k + 0.5) / BUCKETS) * 0.7);
        ctx.beginPath();
        for (let i = 0; i < list.length; i++) {
          const [a, b] = edges[list[i]];
          ctx.moveTo(px[a], py[a]);
          ctx.lineTo(px[b], py[b]);
        }
        ctx.stroke();
      }

      // neurônios agrupados por profundidade; os que acabaram de disparar ficam em creme
      for (let k = 0; k < BUCKETS; k++) nodeBuckets[k].length = 0;
      hot.length = 0;
      for (let i = 0; i < n; i++) {
        if (flash[i] > 0.02) hot.push(i);
        else nodeBuckets[Math.min(BUCKETS - 1, Math.floor(pd[i] * BUCKETS))].push(i);
      }
      for (let k = 0; k < BUCKETS; k++) {
        const list = nodeBuckets[k];
        if (!list.length) continue;
        const d = (k + 0.5) / BUCKETS;
        const r = 0.9 + d * d * 2.1;
        ctx.fillStyle = rgba(SAGE, 0.25 + d * d * 0.65);
        ctx.beginPath();
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          ctx.moveTo(px[p] + r, py[p]);
          ctx.arc(px[p], py[p], r, 0, TAU);
        }
        ctx.fill();
      }
      for (let i = 0; i < hot.length; i++) {
        const p = hot[i];
        const d = pd[p];
        const fl = flash[p];
        ctx.fillStyle = rgba(CREAM, 0.45 + fl * 0.55);
        ctx.beginPath();
        ctx.arc(px[p], py[p], 0.9 + d * d * 2.1 + fl * 2.2, 0, TAU);
        ctx.fill();
      }

      // sinais em trânsito
      for (const p of pulses) {
        const x = px[p.a] + (px[p.b] - px[p.a]) * p.t;
        const y = py[p.a] + (py[p.b] - py[p.a]) * p.t;
        const d = pd[p.a] + (pd[p.b] - pd[p.a]) * p.t;
        ctx.fillStyle = rgba(MIST, 0.18 + d * 0.22);
        ctx.beginPath();
        ctx.arc(x, y, 5 + d * 4, 0, TAU);
        ctx.fill();
        ctx.fillStyle = rgba(CREAM, 0.75 + d * 0.25);
        ctx.beginPath();
        ctx.arc(x, y, 1.6 + d * 1.4, 0, TAU);
        ctx.fill();
      }
    };

    const pace = createScrollPacer();
    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (pace(now)) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      time += dt;

      if (now - lastDraw >= minFrame) {
        lastDraw = now;
        // suaviza a reação ao mouse
        mx += (tx - mx) * (1 - Math.exp(-dt * 4));
        my += (ty - my) * (1 - Math.exp(-dt * 4));
        const yaw = Math.sin(time * 0.21) * 0.38 + mx * 0.3;
        const pitch = Math.sin(time * 0.14 + 1.2) * 0.14 + my * 0.22;

        for (let i = 0; i < n; i++) flash[i] *= Math.exp(-dt * 3.2);
        for (let i = 0; i < pulses.length; i++) {
          const p = pulses[i];
          p.t += dt * p.v;
          if (p.t >= 1) {
            flash[p.b] = 1;
            pulses[i] = newPulse(p.b, p.a);
          }
        }
        draw(yaw, pitch);
      }
      raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf && visible && !document.hidden && !reduced) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    if (reduced) {
      draw(0.35, 0.12);
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(0.35, 0.12);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      wake();
    });
    io.observe(canvas);

    const onVisibility = () => wake();
    document.addEventListener("visibilitychange", onVisibility);

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (fine && !reduced) window.addEventListener("pointermove", onMove, { passive: true });

    wake();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className={`block h-full w-full ${className}`} aria-hidden="true" />;
}
