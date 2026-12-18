---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q084"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 84
question_label: "84*"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 354)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a $5 \times 5$ checkerboard with a square removed that cannot be tiled using right triominoes. Prove that such a tiling does not exist for this board.

## Hint

Remove a square that is not at an odd-odd position. Color the nine odd-odd squares: every $L$ covers at most one of them, but eight $L$ pieces cannot cover nine.

## Solution

Remove the square $(1,2)$ from the $5 \times 5$ board (any square with an even row or an even column works).

**Proof that no tiling exists.** Let $S$ be the set of the nine squares whose row and column are both odd:
$$S = \{(1,1),(1,3),(1,5),(3,1),(3,3),(3,5),(5,1),(5,3),(5,5)\}.$$
Every right triomino lies inside some $2 \times 2$ block, and a $2 \times 2$ block contains at most one square with both coordinates odd, because among two consecutive rows at most one is odd and likewise for columns. Hence each triomino covers at most one square of $S$.

The removed square $(1,2)$ is not in $S$, so all nine squares of $S$ remain on the board. But $24$ remaining squares would need only eight triominoes, and eight triominoes cover at most eight squares of $S$, leaving one uncovered. Therefore no tiling exists.
