---
id: dm1-notes-rosen-discrete-math-8e-c0354-q078
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 78
question_label: '78'
points: null
language: en
topics:
- mathematical-induction
difficulty: 1
question_format: open
verification: self-derived
verification_script: null
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 354)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0354-q079
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q079
---

## Problem

Construct a tiling using right triominoes of the $4 \times 4$ checkerboard with the square in the upper left corner removed.

## Hint

Cut the board into four $2 \times 2$ quadrants, put one triomino around the center, and fill each quadrant with a missing corner by an $L$ piece.

## Solution

Number rows and columns $1$ to $4$ from the top left. The following five right triominoes tile the board with $(1,1)$ removed:
$$\{(1,2),(2,1),(2,2)\}, \quad \{(1,3),(1,4),(2,4)\}, \quad \{(2,3),(3,2),(3,3)\},$$
$$\{(3,1),(4,1),(4,2)\}, \quad \{(3,4),(4,3),(4,4)\}.$$
Each piece is an $L$ inside a $2 \times 2$ block, and together they cover exactly the $15$ remaining squares (the center piece covers one square in each of the three quadrants that are not missing a square).
