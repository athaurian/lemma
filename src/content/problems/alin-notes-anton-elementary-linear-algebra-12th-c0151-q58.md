---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q58.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-15, find the given determinant by any method.

15. $\begin{vmatrix} 0 & 0 & 0 & 0 & -3 \\ 0 & 0 & 0 & -4 & 0 \\ 0 & 0 & -1 & 0 & 0 \\ 0 & 2 & 0 & 0 & 0 \\ 5 & 0 & 0 & 0 & 0 \end{vmatrix}$

## Hint

The only nonzero entries lie on the anti-diagonal. Expand repeatedly along the row or column with a single nonzero entry.

## Solution

Expanding along the first row, the only term is $(-3)$ at column 5 with sign $(-1)^{1+5} = +1$:

$$\det = (-3)\begin{vmatrix} 0 & 0 & 0 & -4 \\ 0 & 0 & -1 & 0 \\ 0 & 2 & 0 & 0 \\ 5 & 0 & 0 & 0 \end{vmatrix}.$$

The remaining $4 \times 4$ determinant is again anti-diagonal. Reversing the order of its rows costs $(-1)^{4 \cdot 3/2} = +1$ and turns it into a diagonal matrix with determinant $(-4)(-1)(2)(5) = 40$. Hence $\det = (-3)(40) = -120$.
