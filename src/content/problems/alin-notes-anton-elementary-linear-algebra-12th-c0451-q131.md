---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 131
question_label: "8.2 Exercise 27"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q131.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_1 : M_{22} \to \mathbb{R}$ and $T_2 : M_{22} \to M_{22}$ be the linear transformations given by $T_1(A) = \operatorname{tr}(A)$ and $T_2(A) = A^{T}$.

a. Find $(T_1 \circ T_2)(A)$, where $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$.

b. Can you find $(T_2 \circ T_1)(A)$? Explain.

## Hint

$T_2 \circ T_1$ means applying $T_1$ first, and $T_1$ outputs a scalar.

## Solution

**a.** $(T_1 \circ T_2)(A) = T_1(A^{T}) = \operatorname{tr}(A^{T}) = \operatorname{tr}(A) = a+d$.

**b.** No. $T_1$ maps into $\mathbb{R}$, but the domain of $T_2$ is $M_{22}$, so the composition $T_2 \circ T_1$ is not defined: the range of $T_1$ is not contained in the domain of $T_2$.
