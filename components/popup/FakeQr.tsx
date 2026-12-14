"use client";

// Decorative QR look-alike. Not a valid QR code, so no phone can scan it.
// and it never points to any website.

const N = 25;

function buildGrid(): boolean[][] {
  const g: boolean[][] = Array.from({ length: N }, () => Array<boolean>(N).fill(false));

  // fixed-seed pseudo random fill, same picture every time
  let seed = 48291;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) g[r][c] = rand() > 0.52;
  }

  // three corner squares, with an empty ring around each
  const corners: [number, number][] = [
    [0, 0],
    [0, N - 7],
    [N - 7, 0],
  ];
  for (const [r0, c0] of corners) {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr;
        const c = c0 + dc;
        if (r >= 0 && r < N && c >= 0 && c < N) g[r][c] = false;
      }
    }
    for (let dr = 0; dr < 7; dr++) {
      for (let dc = 0; dc < 7; dc++) {
        const edge = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const core = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        g[r0 + dr][c0 + dc] = edge || core;
      }
    }
  }
  return g;
}

const GRID = buildGrid();

export default function FakeQr({ size = 168 }: { size?: number }) {
  const quiet = 2; // white border, in modules
  const total = N + quiet * 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${total} ${total}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="QR code"
      className="rounded border border-[#DADCE0] bg-white"
    >
      {GRID.map((row, r) =>
        row.map((on, c) =>
          on ? (
            <rect key={`${r}-${c}`} x={c + quiet} y={r + quiet} width={1} height={1} fill="#111" />
          ) : null
        )
      )}
    </svg>
  );
}
