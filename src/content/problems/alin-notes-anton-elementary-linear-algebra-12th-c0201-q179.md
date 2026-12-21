---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q179"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 179
question_label: "3"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 240)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

Which of the following are linear combinations of
$$A = \begin{bmatrix} 4 & 0 \\ -2 & -2 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & -1 \\ 2 & 3 \end{bmatrix}, \quad C = \begin{bmatrix} 0 & 2 \\ 1 & 4 \end{bmatrix}?$$

(a) $\begin{bmatrix} 6 & -8 \\ -1 & -8 \end{bmatrix}$

(b) $\begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$

(c) $\begin{bmatrix} -1 & 5 \\ 7 & 1 \end{bmatrix}$

## Hint

Treat the matrices as vectors in $\mathbb{R}^4$ and solve $c_1A + c_2B + c_3C = M$ entrywise.

## Solution

(a) $A + 2B - 3C = \begin{bmatrix} 4 & 0 \\ -2 & -2 \end{bmatrix} + \begin{bmatrix} 2 & -2 \\ 4 & 6 \end{bmatrix} + \begin{bmatrix} 0 & -6 \\ -3 & -12 \end{bmatrix} = \begin{bmatrix} 6 & -8 \\ -1 & -8 \end{bmatrix}$.

(b) $O = 0A + 0B + 0C$.

(c) Solving the four equations gives no consistent solution, so it is not a linear combination.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): (a), (b)
