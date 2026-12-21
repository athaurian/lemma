---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q159"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 159
question_label: "8.3 Exercise 4"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 490 / book p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–8, state whether the transformation is an isomorphism. No proof required.

$\begin{bmatrix} a & b \\ c & d \end{bmatrix} \mapsto ad - bc$ from $M_{22}$ to $\mathbb{R}$.

## Hint

Is the determinant map linear?

## Solution

**Not an isomorphism.** The determinant is not a linear map. For example, with $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$, $T(A+B) = 1$ while $T(A)+T(B) = 0$. (Also $M_{22}$ has dimension $4 \neq 1$.)
