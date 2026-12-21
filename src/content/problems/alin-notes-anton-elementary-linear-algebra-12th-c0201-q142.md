---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 142
question_label: "4"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 232)"
rubric_files: []
has_diagram: false
---

## Problem

Use the Subspace Test to determine which of the sets are subspaces of $M_{nn}$.

(a) The set of all $n \times n$ matrices $A$ such that $A^T = -A$.

(b) The set of all $n \times n$ matrices $A$ for which $A\mathbf{x} = \mathbf{0}$ has only the trivial solution.

(c) The set of all $n \times n$ matrices $A$ such that $AB = BA$ for some fixed $n \times n$ matrix $B$.

(d) The set of all invertible $n \times n$ matrices.

## Hint

For the failing sets, look for two matrices in the set whose sum is not, or check the zero matrix.

## Solution

(a) Subspace (skew-symmetric matrices): $(A + C)^T = -A - C = -(A + C)$ and $(kA)^T = kA^T = -kA$, and the zero matrix is skew-symmetric.

(b) Not a subspace: it does not contain the zero matrix (the system $O\mathbf{x} = \mathbf{0}$ has nontrivial solutions for $n \ge 1$), and it is not closed under addition ($I + (-I) = O$).

(c) Subspace: if $AB = BA$ and $CB = BC$, then $(A + C)B = AB + CB = BA + BC = B(A + C)$, and $(kA)B = kAB = kBA = B(kA)$, and the zero matrix commutes with $B$.

(d) Not a subspace: $I$ and $-I$ are invertible but $I + (-I) = O$ is not.

## Rubric Notes

No official answer is printed for even-numbered exercises.
