---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q84"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 84
question_label: "8.1 Exercise 20"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q84.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the basis $S = \{\mathbf{v}_1, \mathbf{v}_2\}$ for $\mathbb{R}^{2}$, where $\mathbf{v}_1 = (-2,1)$ and $\mathbf{v}_2 = (1,3)$, and let $T : \mathbb{R}^{2} \to \mathbb{R}^{3}$ be the linear transformation such that
$$T(\mathbf{v}_1) = (-1,2,0) \quad \text{and} \quad T(\mathbf{v}_2) = (0,-3,5).$$
Find a formula for $T(x_1, x_2)$, and use that formula to find $T(2,-3)$.

## Hint

Solve $(x_1, x_2) = c_1(-2,1) + c_2(1,3)$ and use $T = c_1T(\mathbf{v}_1) + c_2T(\mathbf{v}_2)$.

## Solution

The system $-2c_1 + c_2 = x_1$, $c_1 + 3c_2 = x_2$ gives $c_2 = \frac{x_1+2x_2}{7}$ and $c_1 = \frac{-3x_1+x_2}{7}$. Then
$$T(x_1,x_2) = c_1(-1,2,0) + c_2(0,-3,5) = \left(\frac{3x_1-x_2}{7},\ \frac{-9x_1-4x_2}{7},\ \frac{5x_1+10x_2}{7}\right).$$
In particular,
$$T(2,-3) = \left(\frac{9}{7},\ -\frac{6}{7},\ -\frac{20}{7}\right).$$
