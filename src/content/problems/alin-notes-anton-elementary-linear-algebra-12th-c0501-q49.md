---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 15-16, describe, in words, the effect on the unit square of multiplication by the given diagonal matrix.

(a) $A = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 0 \\ 0 & -5 \end{bmatrix}$

## Hint

A diagonal entry $k > 1$ expands the corresponding direction, $0 < k < 1$ compresses it, and $k < 0$ also reflects.

## Solution

(a) The unit square is stretched horizontally by a factor of 3, becoming a $3 \times 1$ rectangle: $A(x, y) = (3x, y)$.

(b) The unit square is stretched vertically by a factor of 5 and flipped across the $x$-axis, becoming a rectangle of width 1 and height 5 below the $x$-axis: $A(x, y) = (x, -5y)$.
