# Guidelines for Claude

1. Keep story data strictly inside `src/data/episodes.json` (do not hardcode dialogue in React components).
2. Preserve `currentNodeId` when retreating from a choice gate to `IDLE` so players resume right at the choice.
3. Keep all `reqWealth` checks non-consuming (threshold-based, not cost-based).
