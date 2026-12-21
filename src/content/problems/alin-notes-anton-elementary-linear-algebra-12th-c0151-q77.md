---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q77.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 159 / book p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

34. a. In the accompanying figure, the area of the triangle $ABC$ can be expressed as

$$\text{area } ABC = \text{area } ADEC + \text{area } CEFB - \text{area } ADFB$$

Use this and the fact that the area of a trapezoid equals $\frac{1}{2}$ the altitude times the sum of the parallel sides to show that

$$\text{area } ABC = \frac{1}{2}\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}.$$

[Note: In the derivation of this formula, the vertices are labeled such that the triangle is traced counterclockwise proceeding from $(x_1, y_1)$ to $(x_2, y_2)$ to $(x_3, y_3)$. For a clockwise orientation, the determinant above yields the negative of the area.]

b. Use the result in (a) to find the area of the triangle with vertices $(3, 3)$, $(4, 0)$, $(-2, -1)$.

## Hint

Write each trapezoid area as $\frac{1}{2}(y_i + y_j)(x_j - x_i)$ and collect the terms by $x_1, x_2, x_3$.

## Solution

a. The three parallel-sided regions have vertical parallel sides:

$$\text{area } ADEC = \frac{1}{2}(y_1 + y_3)(x_3 - x_1), \quad \text{area } CEFB = \frac{1}{2}(y_3 + y_2)(x_2 - x_3), \quad \text{area } ADFB = \frac{1}{2}(y_1 + y_2)(x_2 - x_1).$$

Substituting into the stated identity and collecting terms,

$$\text{area } ABC = \frac{1}{2}\left[x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\right] = \frac{1}{2}\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}.$$

The determinant is exactly the signed area, positive for counterclockwise labeling.

b. For $(3, 3)$, $(4, 0)$, $(-2, -1)$,

$$\begin{vmatrix} 3 & 3 & 1 \\ 4 & 0 & 1 \\ -2 & -1 & 1 \end{vmatrix} = 3(0 + 1) - 3(4 + 2) + 1(-4 - 0) = 3 - 18 - 4 = -19.$$

The vertices are labeled clockwise, so the area is $\frac{1}{2}|-19| = \frac{19}{2} = 9.5$.
