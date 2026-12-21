---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 103)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21–22, use Theorem 1.8.2 to show that $T$ is a matrix transformation.

(a) $T(x, y) = (2x + y,\ x - y)$
(b) $T(x_1, x_2, x_3) = (x_1,\ x_3,\ x_1 + x_2)$

## Hint

Theorem 1.8.2 says a transformation is a matrix transformation exactly when it is additive and homogeneous, that is, when $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$ and $T(c\mathbf{u}) = cT(\mathbf{u})$. Each component here is a linear expression with no constant term.

## Solution

(a) Let $\mathbf{u} = (x, y)$ and $\mathbf{v} = (x', y')$. Each component of $T$ is a linear combination of the inputs with no constant term:
$$T(\mathbf{u} + \mathbf{v}) = (2(x + x') + (y + y'),\ (x + x') - (y + y')) = T(\mathbf{u}) + T(\mathbf{v}),$$
$$T(c\mathbf{u}) = (2cx + cy,\ cx - cy) = cT(\mathbf{u}).$$
So $T$ is additive and homogeneous. By Theorem 1.8.2 it is a matrix transformation, with standard matrix $\begin{bmatrix} 2 & 1 \\ 1 & -1 \end{bmatrix}$.

(b) Similarly,
$$T(\mathbf{u} + \mathbf{v}) = (x_1 + x_1',\ x_3 + x_3',\ (x_1 + x_1') + (x_2 + x_2')) = T(\mathbf{u}) + T(\mathbf{v}),$$
$$T(c\mathbf{u}) = (cx_1,\ cx_3,\ cx_1 + cx_2) = cT(\mathbf{u}).$$
Hence $T$ is a matrix transformation with standard matrix $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{bmatrix}$.
