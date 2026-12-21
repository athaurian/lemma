---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q01.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, use a property from Table 1 to show that the matrices $A$ and $B$ are not similar.

(a) $A = \begin{bmatrix} 1 & 3 \\ 1 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 2 \\ 1 & 1 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}, \quad B = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$

## Hint

Similar matrices share every similarity invariant, so it is enough to find one invariant (determinant, trace, rank, ...) on which $A$ and $B$ disagree.

## Solution

(a) $\det(A) = 1\cdot 1 - 3\cdot 1 = -2$, while $\det(B) = 1\cdot 1 - 2\cdot 1 = -1$. The determinants differ, so $A$ and $B$ are not similar.

(b) $\operatorname{tr}(A) = 1 + 2 = 3$, while $\operatorname{tr}(B) = -1 + (-1) = -2$. The traces differ, so $A$ and $B$ are not similar.
