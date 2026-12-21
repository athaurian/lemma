---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 17
question_label: "17"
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

a. $\begin{bmatrix} -3 & -1 & 2 & 4 \\ 2 & -3 & 3 & 2 \\ 0 & 2 & -3 & 1 \end{bmatrix}$

b. $\begin{bmatrix} 0 & -1 & -5 & 0 \\ 2 & -9 & 3 & 2 \\ 1 & 4 & -3 & 3 \end{bmatrix}$

## Hint

Look for an entry in the first column that combines with the current upper-left entry to give 1 using only integer arithmetic.

## Solution

a. Add 2 times row 2 to row 1. The new upper-left entry is $-3 + 2 \cdot 2 = 1$, and the first row becomes
$$[1, -7, 8, 8],$$
which has no fractions.

b. Interchange rows 1 and 3. The upper-left entry becomes 1, and the first row $[1, 4, -3, 3]$ has no fractions.
