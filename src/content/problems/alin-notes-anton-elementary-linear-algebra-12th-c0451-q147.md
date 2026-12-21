---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q147"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 147
question_label: "8.2 Exercise 43"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Is a composition of one-to-one matrix transformations one-to-one? Justify your conclusion.

b. Can the composition of a one-to-one matrix transformation and a matrix transformation that is not one-to-one be one-to-one? Account for both possible orders of composition and justify your conclusion.

## Hint

If $T_1(\mathbf{u}) = T_1(\mathbf{v})$ with $\mathbf{u} \neq \mathbf{v}$, what happens to $T_2(T_1(\mathbf{u}))$?

## Solution

**a. Yes.** If $T_1$ and $T_2$ are one-to-one and $(T_2 \circ T_1)(\mathbf{u}) = (T_2 \circ T_1)(\mathbf{v})$, then $T_2(T_1(\mathbf{u})) = T_2(T_1(\mathbf{v}))$, so $T_1(\mathbf{u}) = T_1(\mathbf{v})$, and then $\mathbf{u} = \mathbf{v}$.

**b.** It depends on the order. If $T_2$ is one-to-one and $T_1$ is not, then $T_2 \circ T_1$ is not one-to-one, because a collision $\mathbf{u} \neq \mathbf{v}$ with $T_1(\mathbf{u}) = T_1(\mathbf{v})$ survives $T_2$.

But $T_1 \circ T_2$ can be one-to-one: take $T_2 : \mathbb{R} \to \mathbb{R}^{2}$, $T_2(x) = (0,x)$, which is one-to-one, and $T_1 : \mathbb{R}^{2} \to \mathbb{R}$, $T_1(y_1,y_2) = y_2$, which is not one-to-one. Then $(T_1 \circ T_2)(x) = x$ is the identity, which is one-to-one.
