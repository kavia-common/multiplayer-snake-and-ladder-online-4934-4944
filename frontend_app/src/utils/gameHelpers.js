/**
 * Generate 10x10 board with boustrophedon numbering (1..100) typical for Snake & Ladder
 */
// PUBLIC_INTERFACE
export function getBoardCells() {
  /** Returns cells: [{ index, isEvenRow }] left-to-right top grid rendering order */
  const cells = [];
  // Build rows from top (10) to bottom (1). Top row numbers 100..91 alternating direction.
  for (let row = 10; row >= 1; row--) {
    const start = (row - 1) * 10 + 1;
    const end = row * 10;
    const isEvenRow = row % 2 === 0;
    const numbers = isEvenRow ? [...Array(10)].map((_, i) => end - i) : [...Array(10)].map((_, i) => start + i);
    // For visual grid, we always render left-to-right; we want the correct index number for that cell
    // But the boustrophedon numbering is already baked in above.
    numbers.forEach(n => {
      cells.push({ index: n, isEvenRow });
    });
  }
  return cells;
}

// PUBLIC_INTERFACE
export function applyDiceRoll(prevState, playerId, value) {
  /** Applies dice roll to state positions (no snakes/ladders yet - placeholder) */
  const positions = { ...(prevState.positions || {}) };
  const current = positions[playerId] || 1;
  let next = current + value;
  if (next > 100) next = 100 - (next - 100); // bounce back
  positions[playerId] = next;
  return {
    ...prevState,
    positions,
  };
}
