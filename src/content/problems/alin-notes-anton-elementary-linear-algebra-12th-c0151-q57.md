---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q57.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-15, find the given determinant by any method.

14. $\begin{vmatrix} 3 & -4 & a \\ a^2 & 1 & 2 \\ 2 & a - 1 & 4 \end{vmatrix}$

## Hint

Expand along the first row and collect powers of $a$.

## Solution

$$\begin{vmatrix} 3 & -4 & a \\ a^2 & 1 & 2 \\ 2 & a - 1 & 4 \end{vmatrix} = 3\begin{vmatrix} 1 & 2 \\ a - 1 & 4 \end{vmatrix} - (-4)\begin{vmatrix} a^2 & 2 \\ 2 & 4 \end{vmatrix} + a\begin{vmatrix} a^2 & 1 \\ 2 & a - 1 \end{vmatrix}.$$

The three minors are $4 - 2(a - 1) = 6 - 2a$, $4a^2 - 4$, and $a^2(a - 1) - 2$. Hence

$$3(6 - 2a) + 4(4a^2 - 4) + a(a^3 - a^2 - 2) = a^4 - a^3 + 16a^2 - 8a + 2.$$
