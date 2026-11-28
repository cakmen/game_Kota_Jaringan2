import { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  SearchCheck,
} from 'lucide-react';
import {
  CROSSWORD_ENTRIES,
  GRID_COLS,
  GRID_ROWS,
  buildCrosswordGrid,
  evaluateCrosswordAnswers,
  getEntryCells,
  type CrosswordEntry,
} from '../game/crossword';

interface Area3CrosswordProps {
  onBack: () => void;
  onComplete: (correctWordsCount: number, hintsUsed: number) => void;
}

export function Area3Crossword({ onBack, onComplete }: Area3CrosswordProps) {
  const grid = useMemo(() => buildCrosswordGrid(CROSSWORD_ENTRIES, GRID_ROWS, GRID_COLS), []);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const [userGrid, setUserGrid] = useState<Record<string, string>>({});
  const [activeEntryId, setActiveEntryId] = useState<string>(CROSSWORD_ENTRIES[0].id);
  const activeEntryIdRef = useRef<string>(CROSSWORD_ENTRIES[0].id);
  const [checkedResult, setCheckedResult] = useState<ReturnType<
    typeof evaluateCrosswordAnswers
  > | null>(null);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showClueHint, setShowClueHint] = useState(false);

  const setSyncedActiveEntryId = (id: string) => {
    activeEntryIdRef.current = id;
    setActiveEntryId(id);
  };

  const activeEntry = useMemo(
    () => CROSSWORD_ENTRIES.find((e) => e.id === activeEntryId) ?? CROSSWORD_ENTRIES[0],
    [activeEntryId]
  );

  const activeCellsSet = useMemo(() => {
    const set = new Set<string>();
    for (const c of getEntryCells(activeEntry)) {
      set.add(`${c.row},${c.col}`);
    }
    return set;
  }, [activeEntry]);

  const liveEval = useMemo(
    () => evaluateCrosswordAnswers(userGrid, CROSSWORD_ENTRIES),
    [userGrid]
  );

  const acrossEntries = useMemo(
    () => CROSSWORD_ENTRIES.filter((e) => e.direction === 'across'),
    []
  );
  const downEntries = useMemo(
    () => CROSSWORD_ENTRIES.filter((e) => e.direction === 'down'),
    []
  );

  const focusCell = (row: number, col: number) => {
    const el = inputRefs.current[`${row},${col}`];
    if (el) {
      el.focus();
      el.select();
    }
  };

  const selectEntry = (entry: CrosswordEntry) => {
    setSyncedActiveEntryId(entry.id);
    setShowClueHint(false);
    const cells = getEntryCells(entry);
    if (cells[0]) {
      focusCell(cells[0].row, cells[0].col);
    }
  };

  const handleCellClick = (row: number, col: number) => {
    const cell = grid[row][col];
    if (!cell.solution) return;

    const currentId = activeEntryIdRef.current;
    if (cell.entryIds.length > 1) {
      if (cell.entryIds.includes(currentId)) {
        const nextId = cell.entryIds.find((id) => id !== currentId) ?? cell.entryIds[0];
        setSyncedActiveEntryId(nextId);
      } else {
        setSyncedActiveEntryId(cell.entryIds[0]);
      }
    } else if (cell.entryIds.length === 1) {
      setSyncedActiveEntryId(cell.entryIds[0]);
    }
    setShowClueHint(false);
  };

  const handleCellChange = (row: number, col: number, rawValue: string) => {
    const cleaned = rawValue.toUpperCase().replace(/[^A-Z]/g, '');
    const letter = cleaned.slice(-1);
    const key = `${row},${col}`;

    setUserGrid((prev) => ({
      ...prev,
      [key]: letter,
    }));
    setCheckedResult(null);

    if (letter) {
      const currentEntry =
        CROSSWORD_ENTRIES.find((e) => e.id === activeEntryIdRef.current) ?? activeEntry;
      const cells = getEntryCells(currentEntry);
      const idx = cells.findIndex((c) => c.row === row && c.col === col);
      if (idx >= 0 && idx + 1 < cells.length) {
        const next = cells[idx + 1];
        focusCell(next.row, next.col);
      }
    }
  };

  const handleCellKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    row: number,
    col: number
  ) => {
    const key = `${row},${col}`;

    if (!e.ctrlKey && !e.metaKey && !e.altKey && /^[a-zA-Z]$/.test(e.key)) {
      e.preventDefault();
      const letter = e.key.toUpperCase();
      setUserGrid((prev) => ({ ...prev, [key]: letter }));
      setCheckedResult(null);

      const currentEntry =
        CROSSWORD_ENTRIES.find((entry) => entry.id === activeEntryIdRef.current) ?? activeEntry;
      const cells = getEntryCells(currentEntry);
      const idx = cells.findIndex((c) => c.row === row && c.col === col);
      if (idx >= 0 && idx + 1 < cells.length) {
        const next = cells[idx + 1];
        focusCell(next.row, next.col);
      }
      return;
    }

    if (e.key === 'Backspace') {
      if (!userGrid[key]) {
        const currentEntry =
          CROSSWORD_ENTRIES.find((e) => e.id === activeEntryIdRef.current) ?? activeEntry;
        const cells = getEntryCells(currentEntry);
        const idx = cells.findIndex((c) => c.row === row && c.col === col);
        if (idx > 0) {
          e.preventDefault();
          const prev = cells[idx - 1];
          setUserGrid((old) => ({ ...old, [`${prev.row},${prev.col}`]: '' }));
          focusCell(prev.row, prev.col);
        }
      } else {
        setUserGrid((old) => ({ ...old, [key]: '' }));
        setCheckedResult(null);
      }
      return;
    }

    const move = (dr: number, dc: number) => {
      const nr = row + dr;
      const nc = col + dc;
      if (nr >= 0 && nr < GRID_ROWS && nc >= 0 && nc < GRID_COLS && grid[nr][nc].solution) {
        e.preventDefault();
        focusCell(nr, nc);
      }
    };

    if (e.key === 'ArrowRight') move(0, 1);
    if (e.key === 'ArrowLeft') move(0, -1);
    if (e.key === 'ArrowDown') move(1, 0);
    if (e.key === 'ArrowUp') move(-1, 0);
  };

  const handleRevealOneLetter = () => {
    const cells = getEntryCells(activeEntry);
    const targetIdx = cells.findIndex(({ row, col }, i) => {
      const val = (userGrid[`${row},${col}`] ?? '').toUpperCase();
      return val !== activeEntry.answer[i];
    });

    if (targetIdx >= 0) {
      const target = cells[targetIdx];
      const letter = activeEntry.answer[targetIdx];
      setUserGrid((prev) => ({
        ...prev,
        [`${target.row},${target.col}`]: letter,
      }));
      setHintsUsed((h) => h + 1);
      setCheckedResult(null);
      focusCell(target.row, target.col);
    }
  };

  const handleCheckAnswers = () => {
    const result = evaluateCrosswordAnswers(userGrid, CROSSWORD_ENTRIES);
    setCheckedResult(result);
  };

  const handleReset = () => {
    setUserGrid({});
    setCheckedResult(null);
    setHintsUsed(0);
    setShowClueHint(false);
  };

  const handleFinish = () => {
    const finalEval = evaluateCrosswordAnswers(userGrid, CROSSWORD_ENTRIES);
    onComplete(finalEval.correctCount, hintsUsed);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header Area 3 */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-sky-700">
            <span>Area 3 · Pusat Kendali</span>
            <span aria-hidden="true">·</span>
            <span>Tantangan Penutup</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Teka-Teki Silang Kota Jaringan
          </h1>
          <p className="text-sm text-slate-600">
            Pilih nomor petunjuk lalu ketik jawaban di kotak yang tersedia untuk memulihkan Pusat Kendali.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700 tabular-nums">
          <span>
            Kotak terisi: {liveEval.filledCells}/{liveEval.totalCells}
          </span>
          <span aria-hidden="true" className="text-slate-300">|</span>
          <span>
            Kata benar:{' '}
            {checkedResult
              ? `${checkedResult.correctCount}/${checkedResult.totalWords}`
              : `${liveEval.correctCount}/${liveEval.totalWords}`}
          </span>
        </div>
      </div>

      {/* Layout 2 Kolom: Kiri Grid TTS, Kanan Petunjuk & Kontrol */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Grid TTS */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-3 sm:p-5 space-y-4">
          {/* Petunjuk Aktif di Atas Grid */}
          <div className="bg-sky-50 border border-sky-200 rounded-xl p-3.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-sky-800">
                Petunjuk {activeEntry.number}{' '}
                {activeEntry.direction === 'across' ? 'Mendatar' : 'Menurun'} (
                {activeEntry.answer.length} huruf)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowClueHint((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-900 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showClueHint ? 'Tutup Petunjuk' : 'Petunjuk Tambahan'}</span>
                </button>
                <span aria-hidden="true" className="text-sky-300">·</span>
                <button
                  type="button"
                  onClick={handleRevealOneLetter}
                  className="text-xs font-semibold text-amber-700 hover:text-amber-900 cursor-pointer"
                >
                  Buka 1 Huruf
                </button>
              </div>
            </div>
            <p className="text-sm font-medium text-slate-900">{activeEntry.clue}</p>
            {showClueHint && (
              <p className="text-xs text-slate-600 bg-white border border-sky-100 rounded-lg px-3 py-2">
                Bantuan: {activeEntry.hint}
              </p>
            )}
          </div>

          {/* Matriks Kotak TTS (11 x 15) */}
          <div className="overflow-x-auto pb-1">
            <div
              className="mx-auto grid gap-1 select-none"
              style={{
                gridTemplateColumns: `repeat(${GRID_COLS}, minmax(26px, 34px))`,
                width: 'fit-content',
              }}
              role="grid"
              aria-label="Papan Teka-Teki Silang Kota Jaringan"
            >
              {grid.map((rowArr, r) =>
                rowArr.map((cell, c) => {
                  const key = `${r},${c}`;
                  if (!cell.solution) {
                    return (
                      <div
                        key={key}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-[4px] bg-slate-800/90"
                        aria-hidden="true"
                      />
                    );
                  }

                  const isActiveWord = activeCellsSet.has(key);
                  const val = userGrid[key] ?? '';

                  let statusClass = isActiveWord
                    ? 'bg-sky-50 border-sky-500 text-slate-900'
                    : 'bg-white border-slate-300 text-slate-900';

                  if (checkedResult) {
                    const belongsToCorrect = cell.entryIds.some((id) =>
                      checkedResult.correctWordIds.includes(id)
                    );
                    if (belongsToCorrect) {
                      statusClass = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                    } else if (val) {
                      statusClass = 'bg-rose-50 border-rose-400 text-rose-900';
                    }
                  }

                  return (
                    <div key={key} className="relative w-7 h-7 sm:w-8 sm:h-8">
                      {cell.clueNumber !== null && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-0.5 left-0.5 text-[9px] leading-none font-mono font-bold text-slate-500"
                        >
                          {cell.clueNumber}
                        </span>
                      )}
                      <input
                        ref={(el) => {
                          inputRefs.current[key] = el;
                        }}
                        type="text"
                        inputMode="text"
                        maxLength={2}
                        value={val}
                        aria-label={`Baris ${r + 1} Kolom ${c + 1}${
                          cell.clueNumber ? `, Nomor ${cell.clueNumber}` : ''
                        }`}
                        onClick={() => handleCellClick(r, c)}
                        onFocus={() => {
                          if (!cell.entryIds.includes(activeEntryIdRef.current) && cell.entryIds[0]) {
                            setSyncedActiveEntryId(cell.entryIds[0]);
                          }
                        }}
                        onChange={(e) => handleCellChange(r, c, e.target.value)}
                        onKeyDown={(e) => handleCellKeyDown(e, r, c)}
                        className={`w-full h-full text-center font-mono font-bold text-sm sm:text-base uppercase rounded-[4px] border-2 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors ${statusClass}`}
                      />
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Tombol Aksi TTS */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCheckAnswers}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <SearchCheck className="w-4 h-4" aria-hidden="true" />
                <span>Periksa Jawaban</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Ulangi</span>
              </button>
            </div>

            {checkedResult && (
              <span
                role="status"
                className={`text-sm font-semibold ${
                  checkedResult.correctCount === checkedResult.totalWords
                    ? 'text-emerald-700'
                    : 'text-amber-700'
                }`}
              >
                {checkedResult.correctCount === checkedResult.totalWords
                  ? 'Semua 9 kata benar! Siap melihat hasil.'
                  : `${checkedResult.correctCount} dari ${checkedResult.totalWords} kata sudah benar.`}
              </span>
            )}
          </div>
        </section>

        {/* Daftar Petunjuk Mendatar & Menurun */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900">Mendatar</h2>
              <div className="space-y-1.5">
                {acrossEntries.map((entry) => {
                  const isActive = entry.id === activeEntryId;
                  const isSolved = checkedResult?.correctWordIds.includes(entry.id);

                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => selectEntry(entry)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors flex items-start gap-2 cursor-pointer ${
                        isActive
                          ? 'bg-sky-50 border-sky-400 text-slate-900'
                          : isSolved
                            ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-mono font-bold text-sky-700 shrink-0">
                        {entry.number}.
                      </span>
                      <span className="flex-1 leading-snug">
                        {entry.clue}{' '}
                        <span className="text-slate-400 tabular-nums">
                          ({entry.answer.length})
                        </span>
                      </span>
                      {isSolved && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-200">
              <h2 className="text-sm font-bold text-slate-900">Menurun</h2>
              <div className="space-y-1.5">
                {downEntries.map((entry) => {
                  const isActive = entry.id === activeEntryId;
                  const isSolved = checkedResult?.correctWordIds.includes(entry.id);

                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => selectEntry(entry)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors flex items-start gap-2 cursor-pointer ${
                        isActive
                          ? 'bg-sky-50 border-sky-400 text-slate-900'
                          : isSolved
                            ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-mono font-bold text-sky-700 shrink-0">
                        {entry.number}.
                      </span>
                      <span className="flex-1 leading-snug">
                        {entry.clue}{' '}
                        <span className="text-slate-400 tabular-nums">
                          ({entry.answer.length})
                        </span>
                      </span>
                      {isSolved && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Pembahasan Singkat setelah Periksa Jawaban */}
          {checkedResult && (
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">
                Pembahasan Singkat
              </h3>
              <ul className="space-y-2 text-xs text-slate-600">
                {CROSSWORD_ENTRIES.filter((e) =>
                  checkedResult.correctWordIds.includes(e.id)
                ).map((e) => (
                  <li key={e.id} className="leading-relaxed">
                    <strong className="text-slate-900">
                      {e.number}. {e.answer}:
                    </strong>{' '}
                    {e.explanation}
                  </li>
                ))}
                {checkedResult.correctWordIds.length === 0 && (
                  <li>Belum ada kata yang lengkap dan tepat. Gunakan tombol Petunjuk Tambahan jika perlu bantuan.</li>
                )}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* Navigasi Bawah */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali</span>
        </button>

        <button
          type="button"
          onClick={handleFinish}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-sm font-semibold text-white transition-colors cursor-pointer"
        >
          <span>Selesaikan Misi &amp; Lihat Hasil</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </main>
  );
}
