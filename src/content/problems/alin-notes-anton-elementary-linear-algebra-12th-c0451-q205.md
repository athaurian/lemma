---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q205"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 205
question_label: "8.4 Exercise 23"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Prove: If $B$ and $B'$ are the standard bases for $\mathbb{R}^{n}$ and $\mathbb{R}^{m}$, respectively, then the matrix for a linear transformation $T : \mathbb{R}^{n} \to \mathbb{R}^{m}$ relative to the bases $B$ and $B'$ is the standard matrix for $T$.

## Hint

The columns of the matrix relative to standard bases are $[T(\mathbf{e}_j)]_{B'} = T(\mathbf{e}_j)$, which are exactly the columns of the standard matrix.

## Solution

Let $B = \{\mathbf{e}_1, \ldots, \mathbf{e}_n\}$ and $B' = \{\mathbf{e}'_1, \ldots, \mathbf{e}'_m\}$ be the standard bases. For each $j$,
$$[T]_{B',B}\,\mathbf{e}_j = [T(\mathbf{e}_j)]_{B'} = T(\mathbf{e}_j),$$
since the coordinate vector of a vector in $\mathbb{R}^{m}$ relative to the standard basis is the vector itself. Hence the $j$-th column of $[T]_{B',B}$ equals the $j$-th column of the standard matrix for $T$, so the two matrices are equal.
