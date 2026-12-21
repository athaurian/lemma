---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q180"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 180
question_label: "8.3 Exercise 25"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 491 / book p. 477)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Prove that an inner product space isomorphism preserves angles and distances, that is, the angle between $\mathbf{u}$ and $\mathbf{v}$ in $V$ is equal to the angle between $T(\mathbf{u})$ and $T(\mathbf{v})$ in $W$, and $\|\mathbf{u}-\mathbf{v}\|_V = \|T(\mathbf{u})-T(\mathbf{v})\|_W$.

## Hint

Use that an inner product space isomorphism satisfies $\langle T(\mathbf{x}), T(\mathbf{y})\rangle_W = \langle \mathbf{x}, \mathbf{y}\rangle_V$ for all $\mathbf{x}, \mathbf{y}$.

## Solution

For an inner product space isomorphism, $\langle T(\mathbf{x}), T(\mathbf{y})\rangle_W = \langle \mathbf{x}, \mathbf{y}\rangle_V$ for all $\mathbf{x}, \mathbf{y}$.

**Distances.** Using linearity and the inner product preservation,
$$\|T(\mathbf{u})-T(\mathbf{v})\|_W^{2} = \langle T(\mathbf{u}-\mathbf{v}), T(\mathbf{u}-\mathbf{v})\rangle_W = \langle \mathbf{u}-\mathbf{v}, \mathbf{u}-\mathbf{v}\rangle_V = \|\mathbf{u}-\mathbf{v}\|_V^{2},$$
so the distances are equal after taking square roots.

**Angles.** The cosine of the angle between $\mathbf{u}$ and $\mathbf{v}$ is $\frac{\langle \mathbf{u}, \mathbf{v}\rangle_V}{\|\mathbf{u}\|_V\|\mathbf{v}\|_V}$, and for the images it is
$$\frac{\langle T(\mathbf{u}), T(\mathbf{v})\rangle_W}{\|T(\mathbf{u})\|_W\|T(\mathbf{v})\|_W} = \frac{\langle \mathbf{u}, \mathbf{v}\rangle_V}{\|\mathbf{u}\|_V\|\mathbf{v}\|_V},$$
the same value, so the angles are equal.
