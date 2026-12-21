---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 46
question_label: "7.5 Exercise 46"
points: null
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Use part (b) of Exercise 45 to prove:

a. If $A$ is Hermitian, then $\det(A)$ is real.

b. If $A$ is unitary, then $|\det(A)| = 1$.

## Hint

For (a) use $A^{*} = A$. For (b) use $\det(AA^{*}) = \det(A)\det(A^{*})$ and $\det(I) = 1$.

## Solution

**a.** If $A$ is Hermitian then $A^{*} = A$, so by Exercise 45(b),
$$\det(A) = \det(A^{*}) = \overline{\det(A)},$$
which means $\det(A)$ is real.

**b.** If $A$ is unitary then $AA^{*} = I$, so
$$1 = \det(I) = \det(AA^{*}) = \det(A)\det(A^{*}) = \det(A)\,\overline{\det(A)} = |\det(A)|^{2}.$$
Hence $|\det(A)| = 1$.
