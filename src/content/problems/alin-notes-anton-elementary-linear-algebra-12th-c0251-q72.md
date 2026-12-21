---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 72
question_label: "4.6 Exercise 7"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q72.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 268 / book p. 254)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, find a basis for the given subspace of $\mathbb{R}^3$, and state its dimension.

a. The plane $3x - 2y + 5z = 0$.

b. The plane $x - y = 0$.

c. The line $x = 2t$, $y = -t$, $z = 4t$.

d. All vectors of the form $(a, b, c)$, where $b = a + c$.

## Hint

Solve the defining equation for the free variables and split the general solution into one vector per parameter.

## Solution

**a.** Solving $3x - 2y + 5z = 0$ for $x$ gives $x = \frac{2}{3}y - \frac{5}{3}z$, so $(x, y, z) = y\left(\frac{2}{3}, 1, 0\right) + z\left(-\frac{5}{3}, 0, 1\right)$. Clearing denominators, a basis is $\{(2, 3, 0), (-5, 0, 3)\}$ and the dimension is $2$.

**b.** $x = y$ gives $(x, y, z) = y(1, 1, 0) + z(0, 0, 1)$. A basis is $\{(1, 1, 0), (0, 0, 1)\}$ and the dimension is $2$.

**c.** The vectors are $t(2, -1, 4)$. A basis is $\{(2, -1, 4)\}$ and the dimension is $1$.

**d.** $b = a + c$ gives $(a, b, c) = (a, a + c, c) = a(1, 1, 0) + c(0, 1, 1)$. A basis is $\{(1, 1, 0), (0, 1, 1)\}$ and the dimension is $2$.
