// Corrida 2D vista de cima, desenhada no canvas da máquina de fliperama.
const W = 240;
const H = 280;
const LAP = 1600; // distância de uma volta
const YOU = 0; // qual nave o placar acompanha
const SPEED = 150; // velocidade da corrida

// ---- ajustes: cor, raia (-1 a 1) e largada de cada nave ----
const ships = [
  { color: "#22d3ee", lane: -0.6, start: 0 },
  { color: "#f472b6", lane: 0.1, start: 26 },
  { color: "#39ff14", lane: 0.65, start: -18 },
  { color: "#f59e0b", lane: -0.1, start: -40 },
];

/** Centro da pista em cada ponto do percurso: é o que cria as curvas. */
const center = (d: number) => W / 2 + Math.sin(d / 140) * 34 + Math.sin(d / 61) * 9;
const HALF = 64;

// estrelas em duas velocidades, para dar profundidade
const stars = Array.from({ length: 70 }, (_, i) => ({
  x: (i * 97) % W,
  y: (i * 53) % H,
  near: i % 4 === 0,
}));

export function startRace(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;

  const draw = (s: number) => {
    // posição de cada nave: mesma velocidade base + arrancadas que geram ultrapassagens
    const racers = ships.map((ship, i) => ({
      ...ship,
      i,
      d: ship.start + s * SPEED + Math.sin(s * (0.7 + i * 0.13) + i * 2) * 34,
    }));
    const camera = s * SPEED; // a câmera segue o pelotão
    const screenY = (d: number) => H - 80 - (d - camera);
    const distanceAt = (y: number) => camera + (H - 80 - y);

    ctx.fillStyle = "#070a1a";
    ctx.fillRect(0, 0, W, H);

    for (const star of stars) {
      const y = (star.y + s * (star.near ? 60 : 22)) % H;
      ctx.fillStyle = star.near ? "#e6edf7" : "#5b648a";
      ctx.fillRect(star.x, y, 1, star.near ? 3 : 1);
    }

    // planeta com anel passando ao fundo
    const py = ((s * 14) % (H + 120)) - 60;
    ctx.fillStyle = "#4c1d95";
    ctx.beginPath();
    ctx.arc(26, py, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#f472b6";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(26, py, 29, 7, -0.4, 0, Math.PI * 2);
    ctx.stroke();

    // asfalto e bordas neon
    const edge = (side: number) => {
      for (let y = -4; y <= H + 4; y += 4) ctx.lineTo(center(distanceAt(y)) + side * HALF, y);
    };
    ctx.beginPath();
    edge(-1);
    for (let y = H + 4; y >= -4; y -= 4) ctx.lineTo(center(distanceAt(y)) + HALF, y);
    ctx.fillStyle = "rgb(30 27 75 / 0.9)";
    ctx.fill();

    for (const [side, color] of [[-1, "#22d3ee"], [1, "#f472b6"]] as const) {
      ctx.strokeStyle = ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      ctx.lineWidth = 3;
      ctx.beginPath();
      edge(side);
      ctx.stroke();
    }
    ctx.shadowBlur = 0;

    // faixas tracejadas, presas ao percurso
    ctx.fillStyle = "#8b5cf6";
    for (let d = Math.floor(distanceAt(H) / 36) * 36; d < distanceAt(0); d += 36) {
      for (const lane of [-0.33, 0.33]) ctx.fillRect(center(d) + lane * HALF - 1, screenY(d), 2, 14);
    }

    // linha de chegada quadriculada com pórtico, uma por volta
    const finish = Math.ceil((distanceAt(H + 40)) / LAP) * LAP;
    const fy = screenY(finish);
    if (fy > -30) {
      const left = center(finish) - HALF;
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 16; col++) {
          ctx.fillStyle = (row + col) % 2 ? "#05060a" : "#e6edf7";
          ctx.fillRect(left + col * 8, fy + row * 8, 8, 8);
        }
      }
      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(left - 8, fy - 6, 8, 28);
      ctx.fillRect(left + HALF * 2, fy - 6, 8, 28);
      ctx.font = "8px 'Press Start 2P', monospace";
      ctx.textAlign = "center";
      ctx.fillText("FINISH", center(finish), fy - 6);
    }

    for (const ship of racers) {
      const x = center(ship.d) + ship.lane * (HALF - 12) + Math.sin(s * 2 + ship.i * 3) * 4;
      const y = screenY(ship.d);
      // inclina a nave na direção da curva
      const angle = Math.atan((center(ship.d + 20) - center(ship.d)) / 20);

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      // chama do propulsor
      const flame = 9 + Math.random() * 8;
      ctx.fillStyle = "#8b5cf6";
      ctx.fillRect(-4, 9, 8, flame);
      ctx.fillStyle = "#e6edf7";
      ctx.fillRect(-2, 9, 4, flame / 2);
      // casco, asas e cabine
      ctx.shadowColor = ctx.fillStyle = ship.color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(0, -15);
      for (const [px, qy] of [[5, -3], [13, 9], [4, 7], [0, 11], [-4, 7], [-13, 9], [-5, -3]]) ctx.lineTo(px, qy);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#05060a";
      ctx.fillRect(-2, -5, 4, 7);
      ctx.restore();
    }

    // placar
    const you = racers[YOU];
    const place = 1 + racers.filter((r) => r.d > you.d).length;
    ctx.fillStyle = "rgb(5 6 10 / 0.75)";
    ctx.fillRect(0, 0, W, 20);
    ctx.font = "8px 'Press Start 2P', monospace";
    ctx.textAlign = "left";
    ctx.fillStyle = "#22d3ee";
    ctx.fillText(`POS ${place}/${racers.length}`, 8, 14);
    ctx.textAlign = "right";
    ctx.fillStyle = "#f59e0b";
    ctx.fillText(`LAP ${Math.floor(Math.max(0, you.d) / LAP) + 1}`, W - 8, 14);
  };

  draw(2);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let frame = 0;
  const loop = (ms: number) => {
    draw(ms / 1000);
    frame = requestAnimationFrame(loop);
  };
  // só anima enquanto a tela da máquina está visível
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(loop);
  }).observe(canvas);
}
