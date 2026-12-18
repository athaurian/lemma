---
id: dm1-notes-rosen-discrete-math-8e-c0354-q079
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 79
question_label: '79'
points: null
language: en
topics:
- mathematical-induction
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 354)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q078
---

## Problem

Construct a tiling using right triominoes of the $8 \times 8$ checkerboard with the square in the upper left corner removed.

## Hint

Recursive construction from Example 14: split into four $4 \times 4$ quadrants, place one triomino at the center covering one square of each quadrant that lacks a removed square, then tile each quadrant using Exercise 78.

## Solution

Number rows and columns $1$ to $8$. The board is split into four $4 \times 4$ quadrants. The removed square $(1,1)$ lies in the top-left quadrant.

1. Place one triomino on the three squares adjacent to the center, one from each of the other quadrants: $\{(4,5),(5,4),(5,5)\}$.
2. Now each $4 \times 4$ quadrant has exactly one square removed: $(1,1)$ in the top-left, $(4,5)$ in the top-right, $(5,4)$ in the bottom-left, and $(5,5)$ in the bottom-right.
3. Tile each quadrant by the construction of Exercise 78, translated by $4$ rows or columns where needed.

This uses $1 + 4 \cdot 5 = 21$ triominoes for $64 - 1 = 63$ squares, so it is a complete tiling.
