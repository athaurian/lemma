---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q187"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 187
question_label: "11"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

In each part, determine whether the matrices span $M_{22}$.

(a) $\begin{bmatrix} 1 & 0 \\ 1 & 0 \end{bmatrix}$, $\begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix}$, $\begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix}$

(b) $\begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$, $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}$, $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$

(c) $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}$, $\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$

## Hint

View $M_{22}$ as $\mathbb{R}^4$ and test whether the four matrices are linearly independent, equivalently whether the $4 \times 4$ matrix of their entries has nonzero determinant.

## Solution

(a) All four matrices have equal off-diagonal entries (second row equal to first row), so any combination does too. The matrix $\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$ cannot be obtained, hence they do not span.

(b) The combination $a\begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix} + b\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} + c\begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix} + d\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ has bottom-left entry $c$ and bottom-right entry $a + d$, but the top entries impose relations that make some matrices unreachable (the four matrices are linearly dependent). Hence they do not span.

(c) The four matrices are linearly independent (the $4 \times 4$ matrix of entries has nonzero determinant), hence they span $M_{22}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24):

11. a. The matrices do not span $M_{22}$. b. The matrices do not span $M_{22}$. c. The matrices span $M_{22}$.
