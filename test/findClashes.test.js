const test = require('node:test');
const assert = require('node:assert/strict');
const { findClashes } = require('../src/findClashes');

// Times are minutes since midnight (09:00 = 540, 10:00 = 600, 11:00 = 660).
function session(id, start, end) {
  return { id, room: 'R101', day: 'Mon', start, end };
}

test('AC1: no sessions returns an empty list', () => {
  assert.deepEqual(findClashes([]), []);
});

test('AC2: two overlapping sessions in the same room give exactly one pair', () => {
  const a = session('A', 540, 600); // 09:00-10:00
  const b = session('B', 570, 630); // 09:30-10:30
  assert.deepEqual(findClashes([a, b]), [[a, b]]);
});

test('AC3: back-to-back sessions (09:00-10:00 and 10:00-11:00) give no pair', () => {
  const a = session('A', 540, 600); // 09:00-10:00
  const b = session('B', 600, 660); // 10:00-11:00
  assert.deepEqual(findClashes([a, b]), []);
});

test('AC4: each clashing pair appears only once (A-B, not also B-A)', () => {
  const a = session('A', 540, 600); // 09:00-10:00
  const b = session('B', 570, 630); // 09:30-10:30
  const c = session('C', 580, 620); // 09:40-10:20
  const pairs = findClashes([a, b, c]);
  const ids = pairs.map(([x, y]) => `${x.id}-${y.id}`);
  assert.deepEqual(ids, ['A-B', 'A-C', 'B-C']);
});
