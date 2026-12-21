---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 52
question_label: "Supplementary Exercise 3"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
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

Prove that if $A$ is a positive definite symmetric matrix, and if $\mathbf{u}$ and $\mathbf{v}$ are vectors in $\mathbb{R}^{n}$ in column form, then
$$\langle \mathbf{u}, \mathbf{v}\rangle = \mathbf{u}^{T}A\mathbf{v}$$
is an inner product on $\mathbb{R}^{n}$.

## Hint

Check the four inner product axioms: symmetry, linearity in each slot, and positive definiteness.

## Solution

Define $\langle \mathbf{u}, \mathbf{v}\rangle = \mathbf{u}^{T}A\mathbf{v}$.

**Symmetry.** Since $\mathbf{u}^{T}A\mathbf{v}$ is a scalar it equals its transpose, and $A^{T} = A$:
$$\langle \mathbf{u}, \mathbf{v}\rangle = (\mathbf{u}^{T}A\mathbf{v})^{T} = \mathbf{v}^{T}A^{T}\mathbf{u} = \mathbf{v}^{T}A\mathbf{u} = \langle \mathbf{v}, \mathbf{u}\rangle.$$

**Linearity.** For scalars $k$ and vectors $\mathbf{u}, \mathbf{v}, \mathbf{w}$,
$$\langle k\mathbf{u}+\mathbf{w}, \mathbf{v}\rangle = (k\mathbf{u}+\mathbf{w})^{T}A\mathbf{v} = k\,\mathbf{u}^{T}A\mathbf{v} + \mathbf{w}^{T}A\mathbf{v} = k\langle \mathbf{u}, \mathbf{v}\rangle + \langle \mathbf{w}, \mathbf{v}\rangle,$$
and by symmetry the same holds in the second slot.

**Positive definiteness.** For $\mathbf{u} \neq \mathbf{0}$, $\langle \mathbf{u}, \mathbf{u}\rangle = \mathbf{u}^{T}A\mathbf{u} > 0$ because $A$ is positive definite, and $\langle \mathbf{0}, \mathbf{0}\rangle = 0$.

Hence $\langle \cdot, \cdot\rangle$ is an inner product on $\mathbb{R}^{n}$.
