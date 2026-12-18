---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q081"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 81
question_label: "81*"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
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

Show that a three-dimensional $2^n \times 2^n \times 2^n$ checkerboard with one $1 \times 1 \times 1$ cube missing can be completely covered by $2 \times 2 \times 2$ cubes with one $1 \times 1 \times 1$ cube removed.

## Hint

Induct on $n$, imitating Example 14: split the big cube into eight half-size cubes, place one piece at the center covering the seven sub-cubes adjacent to the center, and recurse on each sub-cube.

## Solution

Let $P(n)$ be the statement for a $2^n \times 2^n \times 2^n$ board.

**Basis step ($n = 1$).** A $2 \times 2 \times 2$ cube with one unit cube missing is exactly one piece of the required shape.

**Inductive step.** Assume $P(k)$ and consider a $2^{k+1} \times 2^{k+1} \times 2^{k+1}$ board with one unit cube missing. Split it into eight $2^k \times 2^k \times 2^k$ sub-cubes. The missing cube lies in one of them. Place one $2 \times 2 \times 2$ piece with its own missing cube at the center of the large board: it covers exactly one unit cube in each of the seven sub-cubes that do not contain the missing cube (the piece sits at the common corner of those seven sub-cubes). Now each of the eight sub-cubes has exactly one unit cube missing, so $P(k)$ tiles each of them.

**Conclusion.** By mathematical induction, $P(n)$ holds for every positive integer $n$.
