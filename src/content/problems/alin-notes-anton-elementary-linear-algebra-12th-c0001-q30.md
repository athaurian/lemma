---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q30.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 36)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–2, determine whether the matrix is in row echelon form, reduced row echelon form, both, or neither.

a. $\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}$

b. $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 2 & 0 \end{bmatrix}$

c. $\begin{bmatrix} 1 & 3 & 4 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$

d. $\begin{bmatrix} 1 & 5 & -3 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$

e. $\begin{bmatrix} 1 & 2 & 3 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}$

f. $\begin{bmatrix} 1 & 2 & 3 & 4 & 5 \\ 0 & 1 & 7 & 1 & 3 \\ 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$

g. $\begin{bmatrix} 1 & -2 & 0 & 1 \\ 0 & 0 & 1 & -2 \\ 0 & 0 & 0 & 0 \end{bmatrix}$

## Hint

Work through the defining properties one at a time. A matrix fails to be in echelon form as soon as a zero row sits above a nonzero row or a leading entry is not 1.

## Solution

a. Row echelon form only: the leading 1's are in order, but the entry $2$ sits above the second leading 1.

b. Neither: the third row has first nonzero entry $2$, not a leading 1, and its leading position is in the same column as the leading 1 of the second row.

c. Row echelon form only: the leading 1's are in columns 1 and 3, but the entry $4$ above the second leading 1 must be zero for reduced form.

d. Row echelon form only: the entry $5$ above the second leading 1 must be zero for reduced form.

e. Neither: the zero row lies above the nonzero third row.

f. Row echelon form only: the leading 1's are in columns 1, 2, and 4, but entries above them (such as $2$ in column 2 and $4$, $5$ in column 4) are nonzero.

g. Both: leading 1's in columns 1 and 3, with zeros elsewhere in those columns. The entry $-2$ in column 2 has no leading 1 above or below it, so it does not matter.
