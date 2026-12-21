---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 24)"
rubric_files: []
has_diagram: true
---

## Problem

The curve $y = ax^2 + bx + c$ shown in the accompanying figure passes through the points $(x_1, y_1)$, $(x_2, y_2)$, and $(x_3, y_3)$. Show that the coefficients $a$, $b$, and $c$ form a solution of the system of linear equations whose augmented matrix is

$$\begin{bmatrix} x_1^2 & x_1 & 1 & y_1 \\ x_2^2 & x_2 & 1 & y_2 \\ x_3^2 & x_3 & 1 & y_3 \end{bmatrix}$$

![Parabola y = ax^2 + bx + c passing through three labeled points](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0001-q21-fig1.svg)

## Hint

A point lies on the curve exactly when its coordinates satisfy the curve's equation. Write that condition for each of the three points.

## Solution

The point $(x_i, y_i)$ lies on $y = ax^2 + bx + c$ exactly when
$$a x_i^2 + b x_i + c = y_i.$$
Writing this equation for $i = 1, 2, 3$ gives the system
$$\begin{aligned} x_1^2 a + x_1 b + c &= y_1 \\ x_2^2 a + x_2 b + c &= y_2 \\ x_3^2 a + x_3 b + c &= y_3 \end{aligned}$$
whose augmented matrix is exactly the one displayed. So every triple $(a, b, c)$ for which the curve passes through the three points is a solution of that system.
