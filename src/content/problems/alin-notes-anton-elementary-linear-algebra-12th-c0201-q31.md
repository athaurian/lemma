---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 31
question_label: "1"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

Let $\mathbf{u} = (3, 2, -1)$, $\mathbf{v} = (0, 2, -3)$, and $\mathbf{w} = (2, 6, 7)$. Compute the indicated vectors.

(a) $\mathbf{v} \times \mathbf{w}$

(b) $\mathbf{w} \times \mathbf{v}$

(c) $(\mathbf{u} + \mathbf{v}) \times \mathbf{w}$

(d) $\mathbf{v} \cdot (\mathbf{v} \times \mathbf{w})$

(e) $\mathbf{v} \times \mathbf{v}$

(f) $(\mathbf{u} - 3\mathbf{w}) \times (\mathbf{u} - 3\mathbf{w})$

## Hint

Use the determinant formula for the cross product. A vector crossed with itself is zero, and a vector dotted with a cross product containing it is zero.

## Solution

(a) $\mathbf{v} \times \mathbf{w} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ 0 & 2 & -3 \\ 2 & 6 & 7 \end{vmatrix} = (2 \cdot 7 - (-3) \cdot 6,\ (-3) \cdot 2 - 0 \cdot 7,\ 0 \cdot 6 - 2 \cdot 2) = (32, -6, -4)$.

(b) $\mathbf{w} \times \mathbf{v} = -\mathbf{v} \times \mathbf{w} = (-32, 6, 4)$.

(c) $\mathbf{u} + \mathbf{v} = (3, 4, -4)$, so $(\mathbf{u} + \mathbf{v}) \times \mathbf{w} = (4 \cdot 7 - (-4) \cdot 6,\ (-4) \cdot 2 - 3 \cdot 7,\ 3 \cdot 6 - 4 \cdot 2) = (52, -29, 10)$.

(d) $\mathbf{v} \cdot (\mathbf{v} \times \mathbf{w}) = 0$ since $\mathbf{v} \times \mathbf{w}$ is orthogonal to $\mathbf{v}$.

(e) $\mathbf{v} \times \mathbf{v} = \mathbf{0}$.

(f) $(\mathbf{u} - 3\mathbf{w}) \times (\mathbf{u} - 3\mathbf{w}) = \mathbf{0}$ by anticommutativity (a vector crossed with itself).

## Rubric Notes

Official answer (Answers to Exercises, p. A23):

1. a. $(32, -6, -4)$ b. $(-32, 6, 4)$ c. $(52, -29, 10)$ d. $0$ e. $(0, 0, 0)$ f. $(0, 0, 0)$
