# Ember Maze

[![make.fun bounty](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/kennas24/makefun-maze-game/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/kennas24/makefun-maze-game/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)

A procedural maze game for the make.fun bounty
[Make the best maze game](https://make.fun/bounty/best-maze-game-20261212-1200).

**Play:** open `index.html` in any desktop browser — single file, fully
offline, no dependencies, no build step.

## How it plays

- Every level is a **freshly generated maze** (recursive backtracker with a
  few loops knocked through for shortcuts). Levels grow from 11×11 upward.
- Reach the **glowing exit portal** in the top-right corner.
- The **minimap fills in as you explore** (fog of war), with an
  explored-percentage bar — you only see where you've been.
- **Timer** (tenths of a second), **step counter**, and per-level
  **best times** saved in localStorage.
- Stuck? Press **H** for a hint path. **R** restarts with a new maze.
- Controls: arrow keys / WASD, swipe, or the on-screen pad on touch devices.
- Smooth slide animation, wall-bump feedback, pulsing exit, and a
  level-complete summary comparing your steps with the shortest route.

## Screenshots

![Level 1 start](screenshots/1-level1-start.png)
![Exploring, minimap filling in](screenshots/2-exploring.png)
![Hint path](screenshots/3-hint-path.png)
![A bigger maze](screenshots/4-big-maze.png)

`main.py` prints the entry summary for the grader:

```bash
python3 main.py
```
