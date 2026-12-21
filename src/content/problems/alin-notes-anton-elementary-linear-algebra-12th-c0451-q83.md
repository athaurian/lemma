---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 83
question_label: "8.1 Exercise 19"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q83.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the basis $S = \{\mathbf{v}_1, \mathbf{v}_2\}$ for $\mathbb{R}^{2}$, where $\mathbf{v}_1 = (1,1)$ and $\mathbf{v}_2 = (1,0)$, and let $T : \mathbb{R}^{2} \to \mathbb{R}^{2}$ be the linear operator for which
$$T(\mathbf{v}_1) = (1,-2) \quad \text{and} \quad T(\mathbf{v}_2) = (-4,1).$$
Find a formula for $T(x_1, x_2)$, and use that formula to find $T(5,-3)$.

## Hint

Express $(x_1, x_2) = c_1\mathbf{v}_1 + c_2\mathbf{v}_2$ and use linearity.

## Solution

Writing $(x_1, x_2) = c_1(1,1) + c_2(1,0)$ gives $c_1 = x_2$ and $c_2 = x_1 - x_2$. Hence
$$T(x_1, x_2) = x_2(1,-2) + (x_1-x_2)(-4,1) = (-4x_1+5x_2,\ x_1-3x_2).$$
Therefore
$$T(5,-3) = (-20-15,\ 5+9) = (-35,\ 14).$$
