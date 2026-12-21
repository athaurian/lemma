---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 85
question_label: "8.1 Exercise 21"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q85.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the basis $S = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ for $\mathbb{R}^{3}$, where $\mathbf{v}_1 = (1,1,1)$, $\mathbf{v}_2 = (1,1,0)$, and $\mathbf{v}_3 = (1,0,0)$, and let $T : \mathbb{R}^{3} \to \mathbb{R}^{3}$ be the linear operator for which
$$T(\mathbf{v}_1) = (2,-1,4), \quad T(\mathbf{v}_2) = (3,0,1), \quad T(\mathbf{v}_3) = (-1,5,1).$$
Find a formula for $T(x_1, x_2, x_3)$, and use that formula to find $T(2,4,-1)$.

## Hint

From $(x_1,x_2,x_3) = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3$ read off $c_1 = x_3$, $c_2 = x_2 - x_3$, $c_3 = x_1 - x_2$.

## Solution

The coordinates are $c_1 = x_3$, $c_2 = x_2 - x_3$, and $c_3 = x_1 - x_2$. Hence
$$T(x_1,x_2,x_3) = x_3(2,-1,4) + (x_2-x_3)(3,0,1) + (x_1-x_2)(-1,5,1) = (-x_1+4x_2-x_3,\ 5x_1-5x_2-x_3,\ x_1+3x_3).$$
Therefore
$$T(2,4,-1) = (-2+16+1,\ 10-20+1,\ 2-3) = (15,\ -9,\ -1).$$
