---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q149"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 149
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
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 233)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

Use the Subspace Test to determine which of the sets are subspaces of $M_{22}$.

(a) All matrices of the form $\begin{bmatrix} a & 0 \\ b & 0 \end{bmatrix}$.

(b) All matrices of the form $\begin{bmatrix} a & 1 \\ b & 1 \end{bmatrix}$.

(c) All $2 \times 2$ matrices $A$ such that
$$A \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 2 \\ 0 \end{bmatrix}.$$

## Hint

Check whether the zero matrix belongs to each set.

## Solution

(a) Subspace: the zero matrix is of the form with $a = b = 0$, and sums and scalar multiples keep the second column zero.

(b) Not a subspace: the zero matrix is not of this form (the entries $1$ cannot be $0$).

(c) Not a subspace: the zero matrix does not satisfy the condition, since $O \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \neq \begin{bmatrix} 2 \\ 0 \end{bmatrix}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): (a)
