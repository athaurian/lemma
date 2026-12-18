---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q083"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 83
question_label: "83"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 1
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

Show that a $5 \times 5$ checkerboard with a corner square removed can be tiled using right triominoes.

## Hint

Give an explicit tiling: 24 squares need eight $L$-trominoes. One tiling is listed in the solution.

## Solution

Remove the upper-left corner $(1,1)$ from a $5 \times 5$ board. The following eight right triominoes cover the remaining $24$ squares:
$$\{(1,2),(1,3),(2,2)\}, \quad \{(1,4),(1,5),(2,5)\}, \quad \{(2,1),(3,1),(3,2)\}, \quad \{(2,3),(2,4),(3,3)\},$$
$$\{(3,4),(3,5),(4,4)\}, \quad \{(4,1),(4,2),(5,1)\}, \quad \{(4,3),(5,2),(5,3)\}, \quad \{(4,5),(5,4),(5,5)\}.$$
Each piece is an $L$ inside a $2 \times 2$ block, and the pieces are disjoint with union the board minus $(1,1)$.
