/**
 * Deterministic ISO-18004 QR Code SVG generator (Byte mode, Versions 1-10, EC Level L, Mask 0).
 * Zero external dependencies.
 */
const CAP_L = [0, 17, 32, 53, 78, 106, 134, 154, 192, 230, 271];
const TOT_CW = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346];
const EC_CW = [0, 7, 10, 15, 20, 26, 36, 40, 48, 60, 72];
const BLOCKS = [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4];
const ALIGN = [[], [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
const VER_BITS = [0, 0, 0, 0, 0, 0, 0, 0x07c94, 0x085bc, 0x09a99, 0x0a4d3];

const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x = (x << 1) ^ (x & 128 ? 0x11d : 0);
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
})();

function gfMul(a: number, b: number): number {
  return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]];
}

function rsPoly(deg: number): number[] {
  let p = [1];
  for (let i = 0; i < deg; i++) {
    const q = [1, EXP[i]];
    const next = new Array<number>(p.length + 1).fill(0);
    for (let a = 0; a < p.length; a++) {
      for (let b = 0; b < q.length; b++) next[a + b] ^= gfMul(p[a], q[b]);
    }
    p = next;
  }
  return p;
}

function rsRem(data: number[], ecLen: number): number[] {
  const gen = rsPoly(ecLen);
  const res = data.concat(new Array<number>(ecLen).fill(0));
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) res[i + j] ^= gfMul(gen[j], coef);
    }
  }
  return res.slice(data.length);
}

export function generateQrSvg(text: string, size = 140): string {
  const encoded = Array.from(new TextEncoder().encode(text));
  let ver = 1;
  while (ver <= 10 && encoded.length > CAP_L[ver]) ver++;
  if (ver > 10) ver = 10;
  const maxLen = Math.min(encoded.length, CAP_L[ver]);
  const n = ver * 4 + 17;

  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };

  pushBits(4, 4); // Byte mode
  pushBits(maxLen, ver >= 10 ? 16 : 8);
  for (let i = 0; i < maxLen; i++) pushBits(encoded[i], 8);

  const dataCwCount = TOT_CW[ver] - EC_CW[ver];
  const maxBits = dataCwCount * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataCw: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
    dataCw.push(byte);
  }
  const pads = [0xec, 0x11];
  for (let i = 0; dataCw.length < dataCwCount; i++) dataCw.push(pads[i % 2]);

  const nb = BLOCKS[ver];
  const ecPerBlk = Math.floor(EC_CW[ver] / nb);
  const shortLen = Math.floor(dataCwCount / nb);
  const longCount = dataCwCount % nb;
  const dBlocks: number[][] = [];
  const eBlocks: number[][] = [];
  let off = 0;
  for (let b = 0; b < nb; b++) {
    const len = shortLen + (b >= nb - longCount ? 1 : 0);
    const blk = dataCw.slice(off, off + len);
    off += len;
    dBlocks.push(blk);
    eBlocks.push(rsRem(blk, ecPerBlk));
  }

  const finalCw: number[] = [];
  const maxD = shortLen + (longCount > 0 ? 1 : 0);
  for (let i = 0; i < maxD; i++) {
    for (let b = 0; b < nb; b++) if (i < dBlocks[b].length) finalCw.push(dBlocks[b][i]);
  }
  for (let i = 0; i < ecPerBlk; i++) {
    for (let b = 0; b < nb; b++) finalCw.push(eBlocks[b][i]);
  }

  const mod = Array.from({ length: n }, () => new Int8Array(n));
  const isFn = Array.from({ length: n }, () => new Uint8Array(n));
  const setFn = (r: number, c: number, v: number) => {
    if (r >= 0 && r < n && c >= 0 && c < n) {
      mod[r][c] = v ? 2 : 1;
      isFn[r][c] = 1;
    }
  };

  const drawFinder = (r: number, c: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const rr = r + dr;
        const cc = c + dc;
        if (rr < 0 || rr >= n || cc < 0 || cc >= n) continue;
        const on =
          dr >= 0 &&
          dr <= 6 &&
          dc >= 0 &&
          dc <= 6 &&
          (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setFn(rr, cc, on ? 1 : 0);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, n - 7);
  drawFinder(n - 7, 0);
  for (let i = 8; i < n - 8; i++) {
    setFn(6, i, i % 2 === 0 ? 1 : 0);
    setFn(i, 6, i % 2 === 0 ? 1 : 0);
  }
  setFn(n - 8, 8, 1);

  for (const r of ALIGN[ver]) {
    for (const c of ALIGN[ver]) {
      if (isFn[r][c]) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          setFn(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1 ? 1 : 0);
        }
      }
    }
  }

  for (let i = 0; i < 9; i++) {
    if (!isFn[8][i]) isFn[8][i] = 1;
    if (!isFn[i][8]) isFn[i][8] = 1;
  }
  for (let i = 0; i < 8; i++) {
    if (!isFn[8][n - 1 - i]) isFn[8][n - 1 - i] = 1;
    if (!isFn[n - 1 - i][8]) isFn[n - 1 - i][8] = 1;
  }
  if (ver >= 7) {
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 3; j++) {
        isFn[i][n - 11 + j] = 1;
        isFn[n - 11 + j][i] = 1;
      }
    }
  }

  let bitIdx = 0;
  const totalBits = finalCw.length * 8;
  let up = true;
  for (let col = n - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let i = 0; i < n; i++) {
      const r = up ? n - 1 - i : i;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (!isFn[r][c]) {
          let b = bitIdx < totalBits ? (finalCw[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1 : 0;
          bitIdx++;
          if ((r + c) % 2 === 0) b ^= 1;
          mod[r][c] = b ? 2 : 1;
        }
      }
    }
    up = !up;
  }

  const fmt = 0x77c4; // EC Level L + Mask 0
  for (let i = 0; i < 15; i++) {
    const b = (fmt >> (14 - i)) & 1;
    if (i < 6) mod[8][i] = b ? 2 : 1;
    else if (i < 8) mod[8][i + 1] = b ? 2 : 1;
    else mod[8][n - 15 + i] = b ? 2 : 1;
    if (i < 8) mod[n - 1 - i][8] = b ? 2 : 1;
    else if (i === 8) mod[7][8] = b ? 2 : 1;
    else mod[14 - i][8] = b ? 2 : 1;
  }

  if (ver >= 7) {
    const vb = VER_BITS[ver];
    for (let i = 0; i < 18; i++) {
      const b = (vb >> i) & 1;
      const r = Math.floor(i / 3);
      const c = n - 11 + (i % 3);
      mod[r][c] = b ? 2 : 1;
      mod[c][r] = b ? 2 : 1;
    }
  }

  let rects = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (mod[r][c] === 2) rects += `<rect x="${c + 2}" y="${r + 2}" width="1" height="1"/>`;
    }
  }

  const vbSize = n + 4;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vbSize} ${vbSize}" width="${size}" height="${size}" shape-rendering="crispEdges"><rect width="${vbSize}" height="${vbSize}" fill="#ffffff"/><g fill="#143628">${rects}</g></svg>`;
}

export function downloadSvgFile(svgMarkup: string, filename: string): void {
  const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  // Delay revoke so browsers reliably complete download
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
