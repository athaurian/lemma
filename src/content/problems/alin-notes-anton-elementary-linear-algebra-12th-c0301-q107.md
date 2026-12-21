---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q107"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 107
question_label: "5.2 Exercise 1"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q107.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, show that $A$ and $B$ are not similar matrices.

$$A = \begin{bmatrix} 1 & 1 \\ 3 & 2 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 0 \\ 3 & -2 \end{bmatrix}$$

## Hint

Similar matrices share every similarity invariant, so compare the traces.

## Solution

Similar matrices have the same trace, so if the traces differ the matrices cannot be similar. Here

$$\operatorname{tr}(A) = 1 + 2 = 3, \qquad \operatorname{tr}(B) = 1 + (-2) = -1.$$

Since $\operatorname{tr}(A) \neq \operatorname{tr}(B)$, $A$ and $B$ are not similar.
