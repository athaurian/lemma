---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 132
question_label: "8.2 Exercise 28"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q132.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Rework Exercise 27 if $T_1 : M_{22} \to M_{22}$ and $T_2 : M_{22} \to M_{22}$ are the linear transformations $T_1(A) = kA$ and $T_2(A) = A^{T}$, where $k$ is a scalar.

## Hint

Both maps now have domain and codomain $M_{22}$, so both compositions are defined.

## Solution

Both compositions are defined now:

$$(T_1 \circ T_2)(A) = T_1(A^{T}) = kA^{T}, \qquad (T_2 \circ T_1)(A) = T_2(kA) = (kA)^{T} = kA^{T}.$$

So $(T_1 \circ T_2)(A) = (T_2 \circ T_1)(A) = kA^{T}$. In contrast to Exercise 27, here the scalars compose differently: $T_1$ outputs a matrix, so $T_2$ can act on it.
