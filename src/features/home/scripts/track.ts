// Formato da pista, usado pelo desenho e pela animação das naves.
// t: 0 = perto da câmera, 1 = horizonte. side: -1 = borda esquerda, 1 = direita.
const CURVE = [
  [250, 345],
  [265, 220],
  [70, 205],
  [105, 110],
];

export const halfWidth = (t: number) => 8 + 150 * (1 - t) ** 1.6;

export function point(t: number, side = 0): [number, number] {
  const u = 1 - t;
  const [a, b, c, d] = CURVE;
  const at = (k: number) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k];
  return [at(0) + side * halfWidth(t), at(1)];
}