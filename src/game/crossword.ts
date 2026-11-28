export type Direction = 'across' | 'down';

export interface CrosswordEntry {
  id: string;
  number: number;
  direction: Direction;
  answer: string;
  row: number;
  col: number;
  clue: string;
  hint: string;
  explanation: string;
}

export interface CrosswordCell {
  row: number;
  col: number;
  solution: string | null;
  clueNumber: number | null;
  entryIds: string[];
}

export const GRID_ROWS = 11;
export const GRID_COLS = 15;

/**
 * Susunan TTS Kota Jaringan (11 baris x 15 kolom).
 * Setiap kata diverifikasi secara programatis oleh validateCrosswordPlacement().
 */
export const CROSSWORD_ENTRIES: CrosswordEntry[] = [
  {
    id: '1-down',
    number: 1,
    direction: 'down',
    answer: 'BLUETOOTH',
    row: 0,
    col: 11,
    clue: 'Koneksi nirkabel jarak dekat, misalnya antara ponsel dan speaker.',
    hint: 'Dimulai huruf B, terdiri dari 9 huruf.',
    explanation: 'Bluetooth digunakan untuk komunikasi nirkabel jarak dekat antarperangkat.',
  },
  {
    id: '2-down',
    number: 2,
    direction: 'down',
    answer: 'JARINGAN',
    row: 3,
    col: 1,
    clue: 'Kumpulan perangkat yang saling terhubung untuk bertukar informasi.',
    hint: 'Berisi 8 huruf, dimulai dari huruf J.',
    explanation: 'Jaringan komputer memungkinkan beberapa perangkat saling berkomunikasi dan berbagi data.',
  },
  {
    id: '3-down',
    number: 3,
    direction: 'down',
    answer: 'ROUTER',
    row: 3,
    col: 8,
    clue: 'Perangkat yang mengarahkan lalu lintas data antarjaringan.',
    hint: 'Terdiri dari 6 huruf, diawali dan diakhiri huruf R.',
    explanation: 'Router menentukan jalur pengiriman data antarjaringan agar tepat sasaran.',
  },
  {
    id: '4-down',
    number: 4,
    direction: 'down',
    answer: 'INTERNET',
    row: 3,
    col: 13,
    clue: 'Jaringan global yang menghubungkan banyak jaringan di seluruh dunia.',
    hint: 'Terdiri dari 8 huruf, diawali huruf I.',
    explanation: 'Internet menghubungkan berbagai jaringan lokal di seluruh dunia.',
  },
  {
    id: '5-across',
    number: 5,
    direction: 'across',
    answer: 'ACCESSPOINT',
    row: 4,
    col: 1,
    clue: 'Perangkat penyedia koneksi Wi-Fi ke jaringan (2 kata digabung, 11 huruf).',
    hint: 'Gabungan dua kata bahasa Inggris: A _ C _ S _ P _ I _ T.',
    explanation: 'Access Point memancarkan sinyal Wi-Fi sehingga perangkat nirkabel terhubung ke jaringan.',
  },
  {
    id: '6-down',
    number: 6,
    direction: 'down',
    answer: 'SWITCH',
    row: 4,
    col: 6,
    clue: 'Perangkat yang menghubungkan beberapa komputer dalam jaringan lokal.',
    hint: 'Terdiri dari 6 huruf, diawali huruf S dan diakhiri huruf H.',
    explanation: 'Switch menghubungkan perangkat-perangkat dalam satu jaringan lokal (LAN).',
  },
  {
    id: '7-across',
    number: 7,
    direction: 'across',
    answer: 'WIFI',
    row: 6,
    col: 0,
    clue: 'Cara menghubungkan perangkat ke jaringan secara nirkabel (tanpa tanda hubung).',
    hint: 'Terdiri dari 4 huruf, sering dipakai ponsel di sekolah atau rumah.',
    explanation: 'Wi-Fi menghubungkan perangkat ke jaringan lokal secara nirkabel, tetapi tidak selalu berarti internet aktif.',
  },
  {
    id: '8-across',
    number: 8,
    direction: 'across',
    answer: 'MODEM',
    row: 6,
    col: 10,
    clue: 'Perangkat yang menghubungkan jaringan pengguna dengan penyedia internet.',
    hint: 'Terdiri dari 5 huruf, diawali dan diakhiri huruf M.',
    explanation: 'Modem menghubungkan jaringan rumah atau sekolah ke layanan penyedia internet (ISP).',
  },
  {
    id: '9-across',
    number: 9,
    direction: 'across',
    answer: 'KABEL',
    row: 9,
    col: 0,
    clue: 'Media koneksi fisik yang menghubungkan komputer secara stabil.',
    hint: 'Terdiri dari 5 huruf, biasa dipasang di komputer laboratorium.',
    explanation: 'Koneksi kabel memberi sambungan fisik yang stabil untuk perangkat jaringan.',
  },
];

export function buildCrosswordGrid(
  entries: CrosswordEntry[] = CROSSWORD_ENTRIES,
  rows: number = GRID_ROWS,
  cols: number = GRID_COLS
): CrosswordCell[][] {
  const grid: CrosswordCell[][] = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => ({
      row: r,
      col: c,
      solution: null,
      clueNumber: null,
      entryIds: [],
    }))
  );

  for (const entry of entries) {
    const startCell = grid[entry.row]?.[entry.col];
    if (startCell && startCell.clueNumber === null) {
      startCell.clueNumber = entry.number;
    }

    for (let i = 0; i < entry.answer.length; i++) {
      const r = entry.direction === 'across' ? entry.row : entry.row + i;
      const c = entry.direction === 'across' ? entry.col + i : entry.col;
      const cell = grid[r]?.[c];
      if (!cell) continue;
      cell.solution = entry.answer[i];
      if (!cell.entryIds.includes(entry.id)) {
        cell.entryIds.push(entry.id);
      }
    }
  }

  return grid;
}

export interface CrosswordValidationResult {
  valid: boolean;
  errors: string[];
}

/**
 * Memverifikasi keabsahan TTS: batas grid, kecocokan persilangan huruf,
 * tidak ada tabrakan paralel/ujung kata tanpa batas kotak hitam.
 */
export function validateCrosswordPlacement(
  entries: CrosswordEntry[] = CROSSWORD_ENTRIES,
  rows: number = GRID_ROWS,
  cols: number = GRID_COLS
): CrosswordValidationResult {
  const errors: string[] = [];
  const letterMap = new Map<string, string>();
  const horizCells = new Set<string>();
  const vertCells = new Set<string>();

  for (const entry of entries) {
    if (!/^[A-Z]+$/.test(entry.answer)) {
      errors.push(`${entry.id}: jawaban harus huruf kapital A-Z tanpa spasi.`);
    }

    for (let i = 0; i < entry.answer.length; i++) {
      const r = entry.direction === 'across' ? entry.row : entry.row + i;
      const c = entry.direction === 'across' ? entry.col + i : entry.col;
      if (r < 0 || r >= rows || c < 0 || c >= cols) {
        errors.push(`${entry.id}: sel (${r},${c}) keluar batas grid.`);
        continue;
      }
      const key = `${r},${c}`;
      const ch = entry.answer[i];
      const prev = letterMap.get(key);
      if (prev && prev !== ch) {
        errors.push(`${entry.id}: konflik persilangan di (${r},${c}) antara ${prev} dan ${ch}.`);
      }
      letterMap.set(key, ch);

      if (entry.direction === 'across') {
        if (horizCells.has(key)) {
          errors.push(`${entry.id}: tumpang tindih kata mendatar di (${r},${c}).`);
        }
        horizCells.add(key);
      } else {
        if (vertCells.has(key)) {
          errors.push(`${entry.id}: tumpang tindih kata menurun di (${r},${c}).`);
        }
        vertCells.add(key);
      }
    }
  }

  // Periksa sel sebelum awal kata dan sesudah akhir kata harus kosong
  for (const entry of entries) {
    const beforeR = entry.direction === 'across' ? entry.row : entry.row - 1;
    const beforeC = entry.direction === 'across' ? entry.col - 1 : entry.col;
    if (letterMap.has(`${beforeR},${beforeC}`)) {
      errors.push(`${entry.id}: sel tepat sebelum awal kata (${beforeR},${beforeC}) tidak kosong.`);
    }

    const afterR =
      entry.direction === 'across' ? entry.row : entry.row + entry.answer.length;
    const afterC =
      entry.direction === 'across' ? entry.col + entry.answer.length : entry.col;
    if (letterMap.has(`${afterR},${afterC}`)) {
      errors.push(`${entry.id}: sel tepat sesudah akhir kata (${afterR},${afterC}) tidak kosong.`);
    }
  }

  // Periksa tidak ada kata sejajar yang menempel sisi tanpa perpotongan valid
  for (const entry of entries) {
    for (let i = 0; i < entry.answer.length; i++) {
      const r = entry.direction === 'across' ? entry.row : entry.row + i;
      const c = entry.direction === 'across' ? entry.col + i : entry.col;
      const key = `${r},${c}`;

      if (entry.direction === 'across') {
        const isCrossing = vertCells.has(key);
        if (!isCrossing) {
          if (letterMap.has(`${r - 1},${c}`) || letterMap.has(`${r + 1},${c}`)) {
            errors.push(`${entry.id}: sel (${r},${c}) menempel secara vertikal ke kata lain tanpa bersilangan.`);
          }
        }
      } else {
        const isCrossing = horizCells.has(key);
        if (!isCrossing) {
          if (letterMap.has(`${r},${c - 1}`) || letterMap.has(`${r},${c + 1}`)) {
            errors.push(`${entry.id}: sel (${r},${c}) menempel secara horizontal ke kata lain tanpa bersilangan.`);
          }
        }
      }
    }
  }

  // Verifikasi setiap kata terhubung dalam satu komponen graf TTS
  const adj = new Map<string, Set<string>>();
  for (const entry of entries) adj.set(entry.id, new Set());
  for (let i = 0; i < entries.length; i++) {
    for (let j = i + 1; j < entries.length; j++) {
      const a = entries[i];
      const b = entries[j];
      const aCells = new Set<string>();
      for (let k = 0; k < a.answer.length; k++) {
        aCells.add(
          a.direction === 'across' ? `${a.row},${a.col + k}` : `${a.row + k},${a.col}`
        );
      }
      for (let k = 0; k < b.answer.length; k++) {
        const bk = b.direction === 'across' ? `${b.row},${b.col + k}` : `${b.row + k},${b.col}`;
        if (aCells.has(bk)) {
          adj.get(a.id)!.add(b.id);
          adj.get(b.id)!.add(a.id);
        }
      }
    }
  }

  if (entries.length > 0) {
    const visited = new Set<string>();
    const queue = [entries[0].id];
    visited.add(entries[0].id);
    while (queue.length > 0) {
      const curr = queue.shift()!;
      for (const nxt of adj.get(curr) ?? []) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          queue.push(nxt);
        }
      }
    }
    if (visited.size !== entries.length) {
      errors.push(`TTS tidak terhubung penuh: ${visited.size}/${entries.length} kata terhubung.`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function getEntryCells(entry: CrosswordEntry): Array<{ row: number; col: number }> {
  return Array.from({ length: entry.answer.length }, (_, i) => ({
    row: entry.direction === 'across' ? entry.row : entry.row + i,
    col: entry.direction === 'across' ? entry.col + i : entry.col,
  }));
}

export function evaluateCrosswordAnswers(
  userGrid: Record<string, string>,
  entries: CrosswordEntry[] = CROSSWORD_ENTRIES
): {
  correctWordIds: string[];
  incorrectWordIds: string[];
  filledCells: number;
  totalCells: number;
  correctCount: number;
  totalWords: number;
} {
  const uniqueCells = new Set<string>();
  let filledCells = 0;

  for (const entry of entries) {
    for (const { row, col } of getEntryCells(entry)) {
      const key = `${row},${col}`;
      if (!uniqueCells.has(key)) {
        uniqueCells.add(key);
        if ((userGrid[key] ?? '').trim().length === 1) {
          filledCells += 1;
        }
      }
    }
  }

  const correctWordIds: string[] = [];
  const incorrectWordIds: string[] = [];

  for (const entry of entries) {
    const cells = getEntryCells(entry);
    const typed = cells
      .map(({ row, col }) => (userGrid[`${row},${col}`] ?? '').toUpperCase())
      .join('');
    if (typed === entry.answer) {
      correctWordIds.push(entry.id);
    } else {
      incorrectWordIds.push(entry.id);
    }
  }

  return {
    correctWordIds,
    incorrectWordIds,
    filledCells,
    totalCells: uniqueCells.size,
    correctCount: correctWordIds.length,
    totalWords: entries.length,
  };
}
