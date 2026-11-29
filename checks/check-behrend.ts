for (const R of [325, 1105, 5525, 27625]) { const pts: [number, number][] = []; for (let x = 1; x * x < R; x++) { const y = Math.round(Math.sqrt(R - x * x)); if (y >= 1 && x * x + y * y === R) pts.push([x, y]); }
  const side = Math.floor(Math.sqrt(R)) + 1, base = 2 * side; const ns = pts.map(([x, y]) => x + base * y); let ap = 0; for (const a of ns) for (const b of ns) if (a !== b && ns.includes(2 * b - a)) ap++;
  console.log(R, "points", pts.length, "three-term progressions among the numbers:", ap); }
