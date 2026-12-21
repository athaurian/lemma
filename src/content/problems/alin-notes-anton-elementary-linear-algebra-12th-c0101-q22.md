---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 22
question_label: "22"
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

(a) $T(x, y, z) = (x + y,\ y + z,\ x)$
(b) $T(x_1, x_2) = (x_2,\ x_1)$

## Hint

Check additivity and homogeneity component by component. Every component is a linear expression without constant term.

## Solution

(a) For $\mathbf{u} = (x,y,z)$ and $\mathbf{v} = (x',y',z')$,
$$T(\mathbf{u} + \mathbf{v}) = ((x+x') + (y+y'),\ (y+y') + (z+z'),\ x+x') = T(\mathbf{u}) + T(\mathbf{v}),$$
$$T(c\mathbf{u}) = (cx + cy,\ cy + cz,\ cx) = cT(\mathbf{u}).$$
So $T$ is additive and homogeneous and hence a matrix transformation, with standard matrix $\begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 0 \end{bmatrix}$.

(b) $T(\mathbf{u} + \mathbf{v}) = (x_2 + x_2',\ x_1 + x_1') = T(\mathbf{u}) + T(\mathbf{v})$ and $T(c\mathbf{u}) = (cx_2, cx_1) = cT(\mathbf{u})$. Thus $T$ is a matrix transformation with standard matrix $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$.
