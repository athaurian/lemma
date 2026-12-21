---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q21.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-21, find the determinant and the eigenvalues of the linear operator $T$.

$T : P_2 \to P_2$, where $T(p(x)) = p(x - 1)$.

## Hint

Use the standard basis $\{1, x, x^2\}$. The matrix is triangular, which makes the determinant and eigenvalues immediate.

## Solution

Applying $T$ to the standard basis:

$$T(1) = 1, \quad T(x) = x - 1, \quad T(x^2) = (x - 1)^2 = x^2 - 2x + 1.$$

Hence

$$[T]_B = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{bmatrix}.$$

This matrix is upper triangular, so $\det(T) = 1 \cdot 1 \cdot 1 = 1$ and the eigenvalues are the diagonal entries: $\lambda = 1$ with algebraic multiplicity $3$.
