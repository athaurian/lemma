---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 108
question_label: "5.2 Exercise 2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q108.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, show that $A$ and $B$ are not similar matrices.

$$A = \begin{bmatrix} 4 & -1 \\ 2 & 4 \end{bmatrix}, \qquad B = \begin{bmatrix} 4 & 1 \\ 2 & 4 \end{bmatrix}$$

## Hint

Similar matrices have equal determinants, so compare $\det(A)$ and $\det(B)$.

## Solution

Similar matrices have the same determinant. Compute

$$\det(A) = 4 \cdot 4 - (-1) \cdot 2 = 16 + 2 = 18,$$

$$\det(B) = 4 \cdot 4 - 1 \cdot 2 = 16 - 2 = 14.$$

Since $\det(A) \neq \det(B)$, the matrices $A$ and $B$ are not similar.
