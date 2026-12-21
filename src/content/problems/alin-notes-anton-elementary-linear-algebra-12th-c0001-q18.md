---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17–18, find a single elementary row operation that will create a 1 in the upper left corner of the given augmented matrix and will not create any fractions in its first row.

a. $\begin{bmatrix} 2 & 4 & -6 & 8 \\ 7 & 1 & 4 & 3 \\ -5 & 4 & 2 & 7 \end{bmatrix}$

b. $\begin{bmatrix} 7 & -4 & -2 & 2 \\ 3 & -1 & 8 & 1 \\ -6 & 3 & -1 & 4 \end{bmatrix}$

## Hint

Check whether the current upper-left entry divides every entry of its row, or whether adding another row to it produces 1.

## Solution

a. Multiply row 1 by $\frac{1}{2}$. The first row becomes $[1, 2, -3, 4]$, which is still an integer row.

b. Add row 3 to row 1. The first row becomes $[1, -1, -3, 6]$.
