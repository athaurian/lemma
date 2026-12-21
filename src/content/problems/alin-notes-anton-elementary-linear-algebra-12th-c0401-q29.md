---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 29
question_label: "6 Supplementary Exercise 1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q29.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Chapter 6 Supplementary Exercises

1. Let $R^4$ have the Euclidean inner product.

a. Find a vector in $R^4$ that is orthogonal to $u_1 = (1, 0, 0, 0)$ and $u_4 = (0, 0, 0, 1)$ and makes equal angles with the vectors $u_2 = (0, 1, 0, 0)$ and $u_3 = (0, 0, 1, 0)$.

b. Find a vector $x = (x_1, x_2, x_3, x_4)$ of length $1$ that is orthogonal to $u_1$ and $u_4$ above and such that the cosine of the angle between $x$ and $u_2$ is twice the cosine of the angle between $x$ and $u_3$.

## Hint

Orthogonality to $u_1$ and $u_4$ forces the first and last coordinates to be zero. The cosine of the angle with $u_2$ (or $u_3$) is then just the second (or third) coordinate divided by the length of $x$.

## Solution

**a.** A vector orthogonal to $u_1 = (1,0,0,0)$ and $u_4 = (0,0,0,1)$ has the form $x = (0, a, b, 0)$. Its cosines with $u_2$ and $u_3$ are
$$\frac{a}{\sqrt{a^2+b^2}} \qquad \text{and} \qquad \frac{b}{\sqrt{a^2+b^2}},$$
so the angles are equal exactly when $|a| = |b|$. For instance $x = (0, 1, 1, 0)$ works (as does $(0,1,-1,0)$ or any nonzero multiple of these).

**b.** Again write $x = (0, a, b, 0)$ with $a^2 + b^2 = 1$. The condition is $a = 2b$, so $4b^2 + b^2 = 1$, giving $b = \pm\frac{1}{\sqrt{5}}$ and $a = \pm\frac{2}{\sqrt{5}}$. Hence
$$x = \pm\left(0, \frac{2}{\sqrt{5}}, \frac{1}{\sqrt{5}}, 0\right),$$
for example $x = \left(0, \frac{2}{\sqrt{5}}, \frac{1}{\sqrt{5}}, 0\right)$.
