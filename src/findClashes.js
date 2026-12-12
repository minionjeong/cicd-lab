const { hasClash } = require('./clash');

// Returns every pair of sessions that clash, each pair only once.
function findClashes(sessions) {
  const pairs = [];
  for (let i = 0; i < sessions.length; i++) {
    // Start at i + 1 so we never compare a session with itself
    // and never report the same pair twice (A-B and B-A).
    for (let j = i + 1; j < sessions.length; j++) {
      if (hasClash(sessions[i], sessions[j])) {
        pairs.push([sessions[i], sessions[j]]);
      }
    }
  }
  return pairs;
}

module.exports = { findClashes };
