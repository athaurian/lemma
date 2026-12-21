---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q02.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, use a property from Table 1 to show that the matrices $A$ and $B$ are not similar.

(a) $A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 1 & 0 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 0 & 1 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{bmatrix}$

## Hint

Compare a similarity invariant from Table 1: the determinant in (a), the trace in (b).

## Solution

(a) Expanding along the first row, $\det(A) = -1$, while the second and third rows of $B$ are equal, so $\det(B) = 0$. Since the determinants differ, $A$ and $B$ are not similar.

(b) Both matrices are singular ($\det(A) = \det(B) = 0$), but $\operatorname{tr}(A) = 1 + 1 + 0 = 2$ and $\operatorname{tr}(B) = 0 + 0 + 0 = 0$. The traces differ, so $A$ and $B$ are not similar.
