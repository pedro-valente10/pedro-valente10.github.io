/** Planeta transparente em canvas 2D, com intro, órbitas e rotas de luz. */
import { LAND } from "../data/land";

type Vec = [number, number, number];
type LatLon = [number, number];

const RAD = Math.PI / 180;
const CYAN = "#22d3ee";
const VIOLET = "#8b5cf6";
const PINK = "#f472b6";
const AMBER = "#f59e0b";
const GREEN = "#39ff14";

// ---- ajustes ----
const SAMPLES = 15000; // pontos testados na esfera (só os que caem em terra aparecem)
const HOME: LatLon = [-22.9, -43.2]; // Rio de Janeiro
const ROUTES: { to: LatLon; color: string }[] = [
  { to: [40.7, -74], color: PINK },
  { to: [51.5, -0.1], color: CYAN },
  { to: [35.7, 139.7], color: AMBER },
  { to: [-33.9, 18.4], color: GREEN },
  { to: [37.8, -122.4], color: VIOLET },
];
const INTRO = { build: 2600, drift: 0, fly: 1500 }; // duração em ms

const toVec = ([lat, lon]: LatLon): Vec => [
  Math.cos(lat * RAD) * Math.sin(lon * RAD),
  Math.sin(lat * RAD),
  Math.cos(lat * RAD) * Math.cos(lon * RAD),
];

function inside(lon: number, lat: number, poly: [number, number][]): boolean {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

/** Distribui pontos por igual na esfera (espiral de Fibonacci). */
function landDots() {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const dots: { v: Vec; scatter: number }[] = [];
  for (let i = 0; i < SAMPLES; i++) {
    const y = 1 - ((i + 0.5) / SAMPLES) * 2;
    const lat = Math.asin(y) / RAD;
    const lon = (((i * golden) / RAD) % 360) - 180;
    if (LAND.some((poly) => inside(lon, lat, poly))) {
      dots.push({ v: toVec([lat, lon]), scatter: Math.random() });
    }
  }
  return dots;
}

function graticule(): Vec[][] {
  const lines: Vec[][] = [];
  for (let lon = -180; lon < 180; lon += 30) {
    lines.push(Array.from({ length: 37 }, (_, i) => toVec([-90 + i * 5, lon])));
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    lines.push(Array.from({ length: 73 }, (_, i) => toVec([lat, -180 + i * 5])));
  }
  return lines;
}

/** Arco que sai da superfície e volta, ligando dois lugares. */
function arc(a: Vec, b: Vec): Vec[] {
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  return Array.from({ length: 49 }, (_, i) => {
    const t = i / 48;
    const k1 = Math.sin((1 - t) * angle) / Math.sin(angle);
    const k2 = Math.sin(t * angle) / Math.sin(angle);
    const lift = 1 + Math.sin(Math.PI * t) * angle * 0.14;
    return [0, 1, 2].map((n) => (a[n] * k1 + b[n] * k2) * lift) as Vec;
  });
}

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function initPlanet(hero: HTMLElement): void {
  const canvas = hero.querySelector<HTMLCanvasElement>("[data-planet-canvas]")!;
  const ctx = canvas.getContext("2d");
  const bar = hero.querySelector<HTMLElement>("[data-progress]")!;
  const percent = hero.querySelector<HTMLElement>("[data-percent]")!;
  const skip = hero.querySelector<HTMLButtonElement>("[data-skip]")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const finishIntro = () => {
    const wasIntro = hero.classList.contains("intro");

    if (wasIntro) {
      hero.classList.add("loader-exit");

      window.setTimeout(() => {
        hero.classList.remove("loader-exit");
      }, 450);
    }

    hero.classList.remove("intro");
    hero.classList.add("ready");

    document.documentElement.classList.remove("planet-loading");
  };
  if (!ctx) return finishIntro();

  const dots = landDots();
  const grid = graticule();
  const home = toVec(HOME);
  const routes = ROUTES.map((r) => ({ color: r.color, end: toVec(r.to), path: arc(home, toVec(r.to)) }));

  let w = 0;
  let h = 0;
  let spin = -HOME[1] * RAD; // começa com o Brasil de frente
  let tilt = 0.28;
  let velocity = 0;
  let dragging: { x: number; y: number } | null = null;
  const mouse = { x: -9999, y: -9999 };
  const pings: number[] = [];
  let phase: "intro" | "idle" = hero.classList.contains("intro") && !reduced ? "intro" : "idle";
  let started = 0;
  let flight: { x: number; y: number; r: number; at: number } | null = null;
  let globe = { x: 0, y: 0, r: 0 };
  let raf = 0;
  let visible = true;
  let finishScheduled = false;

  /** Onde o planeta descansa: no canto direito (no celular, centralizado embaixo do texto). */
  const corner = () => {
    if (w > 820) return { x: w * 0.75, y: h * 0.53, r: Math.min(w * 0.235, h * 0.39) };
    const space = Math.min(w * 0.8, 400); // igual ao padding-bottom de .hero-content no hero.css
    return { x: w / 2, y: h - space / 2, r: Math.min(w * 0.3, 150) };
  };
  const center = () => ({ x: w / 2, y: h * 0.42, r: Math.min(w, h) * 0.27 });

  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (reduced) render(performance.now());
  }

  function endIntro(now: number) {
    if (phase !== "intro") return;
    // o hero deixa de cobrir a navbar: corrige a posição para o planeta não "pular"
    const before = canvas.getBoundingClientRect().top;
    finishIntro();
    resize();
    const shift = canvas.getBoundingClientRect().top - before;
    flight = { x: globe.x, y: globe.y - shift, r: globe.r, at: now };
    phase = "idle";
  }


  function place(now: number) {
    if (phase === "intro") {
      const t = now - started;
      const c = center();

      // Mantém o globo centralizado durante todo o carregamento.
      globe = c;

      const load = clamp(t / INTRO.build);
      bar.style.transform = `scaleX(${load})`;
      percent.textContent = `${Math.round(load * 100)}%`;

      // Inicia o deslocamento diretamente para a posição definitiva.
      if (t >= INTRO.build && !finishScheduled) {
        finishScheduled = true;

        window.setTimeout(() => {
          endIntro(performance.now());
        }, 0);
      }
      return;
    }

    const end = corner();

    if (flight) {
      const k = clamp((now - flight.at) / INTRO.fly);
      const e = ease(k);

      globe = {
        x: mix(flight.x, end.x, e),
        y: mix(flight.y, end.y, e) - Math.sin(Math.PI * e) * h * 0.16,
        r: mix(flight.r, end.r, e),
      };

      if (k >= 1) flight = null;
    } else {
      globe = end;
    }
  }


  /** Gira um ponto do planeta e projeta na tela. z > 0 = lado da frente. */
  function project(v: Vec, scale = 1) {
    const cs = Math.cos(spin);
    const sn = Math.sin(spin);
    const x = v[0] * cs + v[2] * sn;
    const z0 = -v[0] * sn + v[2] * cs;
    const y = v[1] * Math.cos(tilt) - z0 * Math.sin(tilt);
    const z = v[1] * Math.sin(tilt) + z0 * Math.cos(tilt);
    return { x: globe.x + x * globe.r * scale, y: globe.y - y * globe.r * scale, z };
  }

  function lines(list: Vec[][], front: boolean) {
    ctx!.beginPath();
    for (const line of list) {
      let pen = false;
      for (const v of line) {
        const q = project(v);
        if (q.z >= 0 !== front) pen = false;
        else if (pen) ctx!.lineTo(q.x, q.y);
        else {
          ctx!.moveTo(q.x, q.y);
          pen = true;
        }
      }
    }
    ctx!.stroke();
  }

  /** Metade de um anel orbital (atrás ou na frente) com um satélite. */
  function orbit(now: number, front: boolean, size: number, angle: number, color: string, speed: number) {
    const c = ctx!;
    c.save();
    c.translate(globe.x, globe.y);
    c.rotate(angle);
    c.strokeStyle = color;
    c.shadowColor = color;
    c.shadowBlur = 12;
    c.globalAlpha = front ? 0.85 : 0.25;
    c.lineWidth = 1.5;
    c.beginPath();
    c.ellipse(0, 0, globe.r * size, globe.r * size * 0.27, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
    c.stroke();
    const a = (((now * speed) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    if (a < Math.PI === front) {
      c.fillStyle = color;
      c.globalAlpha = 1;
      const x = Math.cos(a) * globe.r * size;
      const y = Math.sin(a) * globe.r * size * 0.27;
      c.fillRect(x - 4, y - 4, 8, 8);
    }
    c.restore();
  }

  function render(now: number) {
    const c = ctx!;
    place(now);
    c.clearRect(0, 0, w, h);
    const { x, y, r } = globe;
    const build = phase === "intro" ? ease(clamp((now - started) / (INTRO.build * 0.85))) : 1;

    // atmosfera
    const halo = c.createRadialGradient(x, y, r * 0.7, x, y, r * 1.45);
    halo.addColorStop(0, "rgba(139,92,246,0)");
    halo.addColorStop(0.45, "rgba(34,211,238,0.16)");
    halo.addColorStop(1, "rgba(244,114,182,0)");
    c.fillStyle = halo;
    c.fillRect(x - r * 1.5, y - r * 1.5, r * 3, r * 3);

    orbit(now, false, 1.38, -0.38, CYAN, 0.0011);
    orbit(now, false, 1.6, 0.5, PINK, -0.0007);

    // lado de trás: fraco, visível através do planeta
    c.lineWidth = 1;
    c.strokeStyle = "rgba(139,92,246,0.18)";
    lines(grid, false);
    c.fillStyle = "#e6edf7";
    for (let pass = 0; pass < 2; pass++) {
      const front = pass === 1;
      if (front) {
        c.strokeStyle = "rgba(34,211,238,0.2)";
        lines(grid, true);
      }
      for (const dot of dots) {
        let q = project(dot.v);
        if (q.z >= 0 !== front) continue;
        const near = front ? clamp(1 - Math.hypot(q.x - mouse.x, q.y - mouse.y) / 90) : 0;
        if (near) q = project(dot.v, 1 + near * 0.09); // o relevo sobe sob o mouse
        // na intro, os pontos chegam espalhados e se encaixam
        const spread = (1 - build) * (0.5 + dot.scatter * 2.5);
        const px = q.x + (q.x - x) * spread;
        const py = q.y + (q.y - y) * spread;
        const size = front ? Math.max(1.1, r / 170) * (1 + near * 1.3) : 1;
        c.globalAlpha = front ? Math.min(1, 0.45 + q.z * 0.55 + near) : 0.16;
        c.fillStyle = near > 0.15 ? CYAN : "#e6edf7";
        c.fillRect(px - size / 2, py - size / 2, size, size);
      }
      c.globalAlpha = 1;
    }

    // contorno neon
    c.save();
    c.shadowColor = CYAN;
    c.shadowBlur = 22;
    c.strokeStyle = "rgba(34,211,238,0.75)";
    c.lineWidth = 1.5;
    c.globalAlpha = build;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.stroke();
    c.restore();

    // rotas de luz saindo do Rio
    routes.forEach((route, i) => {
      const head = (now / 2200 + i * 0.23) % 1;
      for (let s = 1; s < route.path.length; s++) {
        const a = project(route.path[s - 1]);
        const b = project(route.path[s]);
        const behind = (head - s / 48 + 1) % 1; // distância até o pulso
        c.strokeStyle = route.color;
        c.globalAlpha = (b.z >= 0 ? 1 : 0.2) * build * (0.22 + (behind < 0.3 ? (1 - behind / 0.3) * 0.78 : 0));
        c.lineWidth = behind < 0.08 ? 3 : 1.2;
        c.beginPath();
        c.moveTo(a.x, a.y);
        c.lineTo(b.x, b.y);
        c.stroke();
      }
      const end = project(route.end);
      c.globalAlpha = end.z >= 0 ? build : 0.2;
      c.fillStyle = route.color;
      c.fillRect(end.x - 2.5, end.y - 2.5, 5, 5);
    });
    c.globalAlpha = 1;

    const rio = project(home);
    if (rio.z > 0.1 && build === 1) {
      const pulse = (now / 1400) % 1;
      c.strokeStyle = PINK;
      c.globalAlpha = 1 - pulse;
      c.strokeRect(rio.x - 4 - pulse * 12, rio.y - 4 - pulse * 12, 8 + pulse * 24, 8 + pulse * 24);
      c.globalAlpha = 1;
      c.fillStyle = PINK;
      c.fillRect(rio.x - 4, rio.y - 4, 8, 8);
      if (phase === "idle") {
        c.font = '8px "Press Start 2P", monospace';
        c.fillStyle = "#e6edf7";
        c.textAlign = "right";
        c.fillText("RIO DE JANEIRO", rio.x - 14, rio.y + 18);
      }
    }

    orbit(now, true, 1.38, -0.38, CYAN, 0.0011);
    orbit(now, true, 1.6, 0.5, PINK, -0.0007);

    // ondas criadas pelo clique
    for (let i = pings.length - 1; i >= 0; i--) {
      const age = (now - pings[i]) / 900;
      if (age >= 1) pings.splice(i, 1);
      else {
        c.strokeStyle = VIOLET;
        c.globalAlpha = 1 - age;
        c.lineWidth = 2;
        c.beginPath();
        c.arc(x, y, r * (1 + age * 0.8), 0, Math.PI * 2);
        c.stroke();
        c.globalAlpha = 1;
      }
    }
  }

  let last = performance.now();
  function frame(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!dragging) {
      spin += (0.16 + velocity) * dt;
      velocity *= 0.95;
    }
    render(now);
    raf = visible ? requestAnimationFrame(frame) : 0;
  }

  const local = (e: PointerEvent) => {
    const b = canvas.getBoundingClientRect();
    return { x: e.clientX - b.left, y: e.clientY - b.top };
  };
  const onGlobe = (p: { x: number; y: number }) => Math.hypot(p.x - globe.x, p.y - globe.y) < globe.r * 1.05;

  canvas.addEventListener("pointerdown", (e) => {
    if (phase !== "idle" || !onGlobe(local(e))) return;
    dragging = { x: e.clientX, y: e.clientY };
    velocity = 0;
    pings.push(performance.now());
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    const p = local(e);
    mouse.x = p.x;
    mouse.y = p.y;
    canvas.style.cursor = dragging ? "grabbing" : onGlobe(p) ? "grab" : "";
    if (!dragging) return;
    const dx = (e.clientX - dragging.x) / globe.r;
    spin += dx;
    velocity = dx * 30;
    tilt = Math.max(-0.9, Math.min(0.9, tilt + (e.clientY - dragging.y) / globe.r));
    dragging = { x: e.clientX, y: e.clientY };
    if (reduced) render(performance.now());
  });
  const release = () => (dragging = null);
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);
  canvas.addEventListener("pointerleave", () => (mouse.x = mouse.y = -9999));
  canvas.addEventListener("keydown", (e) => {
    const move = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.15], ArrowDown: [0, 0.15] }[e.key];
    if (!move) return;
    e.preventDefault();
    spin += move[0];
    tilt = Math.max(-0.9, Math.min(0.9, tilt + move[1]));
    if (reduced) render(performance.now());
  });

  skip.addEventListener("click", () => endIntro(performance.now()));
  addEventListener("keydown", (e) => e.key === "Escape" && endIntro(performance.now()));
  addEventListener("resize", resize);

  resize();
  if (phase === "idle") finishIntro();
  if (reduced) return render(performance.now());

  // pausa o desenho quando o hero sai da tela
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }).observe(hero);
  started = performance.now();
  if (!raf) raf = requestAnimationFrame(frame);
}
