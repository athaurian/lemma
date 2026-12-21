---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 123
question_label: "8.2 Exercise 19"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q123.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_1 \to \mathbb{R}^{2}$ be the function defined by the formula $T(p(x)) = (p(0), p(1))$.

a. Find $T(1-2x)$.

b. Show that $T$ is a linear transformation.

c. Show that $T$ is one-to-one.

d. Find $T^{-1}(2,3)$, and sketch its graph.

## Hint

Write $p(x) = a+bx$, so $T(a+bx) = (a, a+b)$.

## Solution

**a.** $T(1-2x) = (1, 1-2) = (1,-1)$.

**b.** $T(p+q) = ((p+q)(0), (p+q)(1)) = (p(0)+q(0), p(1)+q(1)) = T(p)+T(q)$, and $T(kp) = (kp(0), kp(1)) = kT(p)$.

**c.** If $T(a+bx) = (a, a+b) = (0,0)$ then $a = 0$ and $b = 0$, so the kernel is $\{0\}$.

**d.** We need $a = 2$ and $a+b = 3$, so $a = 2$, $b = 1$, and $T^{-1}(2,3) = 2+x$. Its graph is the line $y = 2+x$ (through $(0,2)$ and $(1,3)$).
