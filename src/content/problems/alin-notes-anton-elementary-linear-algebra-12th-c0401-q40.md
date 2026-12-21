---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 40
question_label: "6 Supplementary Exercise 12"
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

12. Let $\mathbf{u}$ and $\mathbf{v}$ be vectors in an inner product space.

a. Prove that $\|\mathbf{u}\| = \|\mathbf{v}\|$ if and only if $\mathbf{u} + \mathbf{v}$ and $\mathbf{u} - \mathbf{v}$ are orthogonal.

b. Give a geometric interpretation of this result in $R^2$ with the Euclidean inner product.

## Hint

Expand $\langle\mathbf{u} + \mathbf{v}, \mathbf{u} - \mathbf{v}\rangle$ as a difference of squared norms.

## Solution

**a.** By bilinearity,
$$\langle\mathbf{u} + \mathbf{v}, \mathbf{u} - \mathbf{v}\rangle = \langle\mathbf{u}, \mathbf{u}\rangle - \langle\mathbf{u}, \mathbf{v}\rangle + \langle\mathbf{v}, \mathbf{u}\rangle - \langle\mathbf{v}, \mathbf{v}\rangle = \|\mathbf{u}\|^2 - \|\mathbf{v}\|^2.$$
The vectors $\mathbf{u} + \mathbf{v}$ and $\mathbf{u} - \mathbf{v}$ are orthogonal exactly when this inner product is zero, which happens exactly when $\|\mathbf{u}\|^2 = \|\mathbf{v}\|^2$, that is, $\|\mathbf{u}\| = \|\mathbf{v}\|$.

**b.** In $R^2$, $\mathbf{u}$ and $\mathbf{v}$ are adjacent sides of a parallelogram whose diagonals are $\mathbf{u} + \mathbf{v}$ and $\mathbf{u} - \mathbf{v}$. The result says the diagonals are perpendicular exactly when the two adjacent sides have equal length, that is, exactly when the parallelogram is a rhombus. So a parallelogram is a rhombus if and only if its diagonals are perpendicular.
