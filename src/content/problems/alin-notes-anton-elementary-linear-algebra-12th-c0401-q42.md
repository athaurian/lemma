---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 42
question_label: "6 Supplementary Exercise 14"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 412 / book p. 398)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

14. Prove: If $\langle\mathbf{u}, \mathbf{v}\rangle_1$ and $\langle\mathbf{u}, \mathbf{v}\rangle_2$ are two inner products on a vector space $V$, then the quantity $\langle\mathbf{u}, \mathbf{v}\rangle = \langle\mathbf{u}, \mathbf{v}\rangle_1 + \langle\mathbf{u}, \mathbf{v}\rangle_2$ is also an inner product.

## Hint

Check the four inner product axioms one at a time, using that each summand satisfies them.

## Solution

For all vectors $\mathbf{u}, \mathbf{v}, \mathbf{w}$ and scalars $k$:

1. Symmetry: $\langle\mathbf{u}, \mathbf{v}\rangle = \langle\mathbf{u}, \mathbf{v}\rangle_1 + \langle\mathbf{u}, \mathbf{v}\rangle_2 = \langle\mathbf{v}, \mathbf{u}\rangle_1 + \langle\mathbf{v}, \mathbf{u}\rangle_2 = \langle\mathbf{v}, \mathbf{u}\rangle$.
2. Additivity: $\langle\mathbf{u} + \mathbf{w}, \mathbf{v}\rangle = \langle\mathbf{u} + \mathbf{w}, \mathbf{v}\rangle_1 + \langle\mathbf{u} + \mathbf{w}, \mathbf{v}\rangle_2 = \langle\mathbf{u}, \mathbf{v}\rangle_1 + \langle\mathbf{w}, \mathbf{v}\rangle_1 + \langle\mathbf{u}, \mathbf{v}\rangle_2 + \langle\mathbf{w}, \mathbf{v}\rangle_2 = \langle\mathbf{u}, \mathbf{v}\rangle + \langle\mathbf{w}, \mathbf{v}\rangle$.
3. Homogeneity: $\langle k\mathbf{u}, \mathbf{v}\rangle = k\langle\mathbf{u}, \mathbf{v}\rangle_1 + k\langle\mathbf{u}, \mathbf{v}\rangle_2 = k\langle\mathbf{u}, \mathbf{v}\rangle$.
4. Positivity: $\langle\mathbf{u}, \mathbf{u}\rangle = \langle\mathbf{u}, \mathbf{u}\rangle_1 + \langle\mathbf{u}, \mathbf{u}\rangle_2 \ge 0$ since both terms are nonnegative, and it equals $0$ only if both terms are $0$, that is, only if $\mathbf{u} = \mathbf{0}$.

Thus $\langle\mathbf{u}, \mathbf{v}\rangle$ satisfies all the inner product axioms.
