"""Ember Maze — entry point for the make.fun maze game bounty.

The game itself is index.html (single file, offline); main.ts mirrors
the core maze logic. This script prints how to play and writes the
entry summary for the grader.
"""

import os

ENTRY = (
    "Ember Maze: a procedural maze game in a single offline HTML file. "
    "Open index.html in a desktop browser. Explore a freshly generated "
    "maze, reach the glowing exit, and watch the fog-of-war minimap "
    "fill in as you go. Levels grow, with a timer, step counter, "
    "best times, hint path (H), keyboard/WASD, swipe and touch pad."
)


def main() -> None:
    print(ENTRY)
    try:
        out_dir = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")
        os.makedirs(out_dir, exist_ok=True)
        with open(os.path.join(out_dir, "entry.txt"), "w", encoding="utf-8") as f:
            f.write(ENTRY + "\n")
    except OSError:
        pass


if __name__ == "__main__":
    main()
