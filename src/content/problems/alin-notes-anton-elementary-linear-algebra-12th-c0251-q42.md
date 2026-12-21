---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 42
question_label: "4.5 Exercise 11"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q42.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the coordinate vector of $\mathbf{w}$ relative to the basis $S = \{\mathbf{u}_1, \mathbf{u}_2\}$ for $\mathbb{R}^2$.

a. $\mathbf{u}_1 = (2, -4)$, $\mathbf{u}_2 = (3, 8)$; $\mathbf{w} = (1, 1)$

b. $\mathbf{u}_1 = (1, 1)$, $\mathbf{u}_2 = (0, 2)$; $\mathbf{w} = (a, b)$

## Hint

Solve $\mathbf{w} = c_1\mathbf{u}_1 + c_2\mathbf{u}_2$ for the coordinates $c_1, c_2$.

## Solution

**a.** Solving
$$c_1(2, -4) + c_2(3, 8) = (1, 1)$$
gives $2c_1 + 3c_2 = 1$ and $-4c_1 + 8c_2 = 1$, hence $c_2 = \frac{3}{14}$ and $c_1 = \frac{5}{28}$. Thus
$$[\mathbf{w}]_S = \left(\frac{5}{28}, \frac{3}{14}\right).$$

**b.** From
$$c_1(1, 1) + c_2(0, 2) = (a, b)$$
we get $c_1 = a$ and $c_1 + 2c_2 = b$, so $c_2 = \frac{b - a}{2}$ and
$$[\mathbf{w}]_S = \left(a, \frac{b - a}{2}\right).$$
