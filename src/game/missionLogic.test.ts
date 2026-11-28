import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CROSSWORD_ENTRIES,
  buildCrosswordGrid,
  evaluateCrosswordAnswers,
  getEntryCells,
  validateCrosswordPlacement,
} from './crossword';
import {
  calculateScoreBreakdown,
  canAccessArea,
  createInitialProgress,
  getCompletedStagesCount,
} from './missionLogic';
import { resolveLumiHomeUrl, sanitizeHttpUrl } from './lumiNavigation';

test('crossword placement has zero errors, valid crossings, and full connectivity', () => {
  const result = validateCrosswordPlacement(CROSSWORD_ENTRIES);
  assert.equal(result.valid, true, `Errors: ${result.errors.join('; ')}`);
});

test('crossword grid contains all 9 expected terms and exact cell counts', () => {
  assert.equal(CROSSWORD_ENTRIES.length, 9);
  const grid = buildCrosswordGrid(CROSSWORD_ENTRIES);
  for (const entry of CROSSWORD_ENTRIES) {
    const cells = getEntryCells(entry);
    assert.equal(cells.length, entry.answer.length);
    const wordInGrid = cells.map(({ row, col }) => grid[row][col].solution).join('');
    assert.equal(wordInGrid, entry.answer);
    assert.equal(grid[entry.row][entry.col].clueNumber, entry.number);
  }
});

test('crossword answer evaluation counts exact filled cells and correct words', () => {
  const userGrid: Record<string, string> = {};
  for (const entry of CROSSWORD_ENTRIES) {
    const cells = getEntryCells(entry);
    cells.forEach(({ row, col }, idx) => {
      userGrid[`${row},${col}`] = entry.answer[idx];
    });
  }

  const allCorrect = evaluateCrosswordAnswers(userGrid);
  assert.equal(allCorrect.correctCount, 9);
  assert.equal(allCorrect.totalWords, 9);
  assert.equal(allCorrect.filledCells, allCorrect.totalCells);

  // Break one cell that is only in KABEL (col 0, row 9 = K)
  userGrid['9,0'] = 'X';
  const oneWrong = evaluateCrosswordAnswers(userGrid);
  assert.equal(oneWrong.correctCount, 8);
  assert.ok(oneWrong.incorrectWordIds.includes('9-across'));
});

test('sequential area unlocking enforces Area 1 -> Area 2 -> Area 3 -> Results', () => {
  const p = createInitialProgress();
  assert.equal(getCompletedStagesCount(p), 0);
  assert.equal(canAccessArea('area1', p), true);
  assert.equal(canAccessArea('area2', p), false);
  assert.equal(canAccessArea('area3', p), false);
  assert.equal(canAccessArea('results', p), false);

  p.area1Completed = true;
  assert.equal(canAccessArea('area2', p), true);
  assert.equal(canAccessArea('area3', p), false);

  p.area2Completed = true;
  assert.equal(canAccessArea('area3', p), true);
  assert.equal(canAccessArea('results', p), false);

  p.area3Completed = true;
  assert.equal(getCompletedStagesCount(p), 3);
  assert.equal(canAccessArea('results', p), true);
});

test('score calculation returns accurate percentages and pass/retry threshold', () => {
  const perfect = {
    ...createInitialProgress(),
    area1Completed: true,
    area1Correct: 3,
    area2Completed: true,
    area2Correct: 5,
    area3Completed: true,
    area3Correct: 9,
  };
  const perfectScore = calculateScoreBreakdown(perfect);
  assert.equal(perfectScore.totalCorrect, 17);
  assert.equal(perfectScore.totalQuestions, 17);
  assert.equal(perfectScore.finalScore, 100);
  assert.equal(perfectScore.passed, true);

  const borderlineFail = {
    ...perfect,
    area1Correct: 1,
    area2Correct: 2,
    area3Correct: 4, // 7 / 17 = 41%
  };
  const lowScore = calculateScoreBreakdown(borderlineFail);
  assert.equal(lowScore.finalScore, 41);
  assert.equal(lowScore.passed, false);
});

test('sanitizeHttpUrl accepts http/https and rejects javascript/invalid URLs', () => {
  assert.equal(sanitizeHttpUrl('https://lumi.example.com/home'), 'https://lumi.example.com/home');
  assert.equal(sanitizeHttpUrl('http://localhost:8080/'), 'http://localhost:8080/');
  assert.equal(sanitizeHttpUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeHttpUrl('not-a-url'), null);
});

test('resolveLumiHomeUrl detects ?home= query param and external referrer safely', () => {
  assert.equal(
    resolveLumiHomeUrl({
      search: '?home=https%3A%2F%2Flumi.sekolah.id%2Fberanda',
      referrer: '',
      currentOrigin: 'https://user.github.io',
    }),
    'https://lumi.sekolah.id/beranda'
  );

  assert.equal(
    resolveLumiHomeUrl({
      search: '',
      referrer: 'https://lumi.sekolah.id/kelas',
      currentOrigin: 'https://user.github.io',
    }),
    'https://lumi.sekolah.id/kelas'
  );

  // Same-origin referrer is ignored so internal reloads do not loop
  assert.equal(
    resolveLumiHomeUrl({
      search: '',
      referrer: 'https://user.github.io/misi5/',
      currentOrigin: 'https://user.github.io',
    }),
    null
  );
});

