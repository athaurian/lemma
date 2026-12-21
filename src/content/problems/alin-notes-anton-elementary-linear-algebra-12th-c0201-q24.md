---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q24.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 204)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_A: \mathbb{R}^3 \to \mathbb{R}^3$ be multiplication by the matrix
$$A = \begin{bmatrix} 2 & -4 & 3 \\ 3 & 1 & 2 \\ 1 & 4 & -1 \end{bmatrix}$$
Find a vector equation for the image under multiplication by $A$ of the line segment
$$(x, y, z) = (1 - t)(2, -3, 1) + t(4, 1, 2) \qquad (0 \le t \le 1).$$

## Hint

Rewrite the segment as $\mathbf{p} + t\mathbf{d}$ with $\mathbf{p} = (2, -3, 1)$ and $\mathbf{d} = (4, 1, 2) - (2, -3, 1)$, then apply $A$: the image is $A\mathbf{p} + tA\mathbf{d}$ for $0 \le t \le 1$.

## Solution

The segment is $(x, y, z) = (2, -3, 1) + t(2, 4, 1)$. Compute
$$A(2, -3, 1) = (4 + 12 + 3,\ 6 - 3 + 2,\ 2 - 12 - 1) = (19, 5, -11),$$
$$A(2, 4, 1) = (4 - 16 + 3,\ 6 + 4 + 2,\ 2 + 16 - 1) = (-9, 12, 17).$$
So the image is
$$(x, y, z) = (19, 5, -11) + t(-9, 12, 17) \qquad (0 \le t \le 1).$$
