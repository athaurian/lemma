---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 43
question_label: "4.5 Exercise 12"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q43.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the coordinate vector of $\mathbf{w}$ relative to the basis $S = \{\mathbf{u}_1, \mathbf{u}_2\}$ for $\mathbb{R}^2$.

a. $\mathbf{u}_1 = (1, -1)$, $\mathbf{u}_2 = (1, 1)$; $\mathbf{w} = (1, 0)$

b. $\mathbf{u}_1 = (1, -1)$, $\mathbf{u}_2 = (1, 1)$; $\mathbf{w} = (0, 1)$

## Hint

Solve $\mathbf{w} = c_1\mathbf{u}_1 + c_2\mathbf{u}_2$.

## Solution

**a.** $c_1(1, -1) + c_2(1, 1) = (1, 0)$ gives $c_1 + c_2 = 1$ and $-c_1 + c_2 = 0$, hence $c_1 = c_2 = \frac{1}{2}$ and $[\mathbf{w}]_S = \left(\frac{1}{2}, \frac{1}{2}\right)$.

**b.** $c_1(1, -1) + c_2(1, 1) = (0, 1)$ gives $c_1 + c_2 = 0$ and $-c_1 + c_2 = 1$, hence $c_1 = -\frac{1}{2}$, $c_2 = \frac{1}{2}$, and $[\mathbf{w}]_S = \left(-\frac{1}{2}, \frac{1}{2}\right)$.
