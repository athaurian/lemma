---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 103)"
rubric_files: []
has_diagram: false
---

## Problem

Use matrix multiplication to find the reflection of $(2, -5, 3)$ about the

(a) $xy$-plane. (b) $xz$-plane. (c) $yz$-plane.

## Hint

In $R^3$ the reflection about the $xy$-plane is $(x,y,z) \mapsto (x,y,-z)$, about the $xz$-plane is $(x,y,z) \mapsto (x,-y,z)$, and about the $yz$-plane is $(x,y,z) \mapsto (-x,y,z)$.

## Solution

(a) $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix}\begin{bmatrix} 2 \\ -5 \\ 3 \end{bmatrix} = \begin{bmatrix} 2 \\ -5 \\ -3 \end{bmatrix}$

(b) $\begin{bmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 2 \\ -5 \\ 3 \end{bmatrix} = \begin{bmatrix} 2 \\ 5 \\ 3 \end{bmatrix}$

(c) $\begin{bmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 2 \\ -5 \\ 3 \end{bmatrix} = \begin{bmatrix} -2 \\ -5 \\ 3 \end{bmatrix}$
