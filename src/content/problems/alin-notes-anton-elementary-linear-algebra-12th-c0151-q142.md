---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 185 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

28. a. What relationship must hold for the point $\mathbf{p} = (a, b, c)$ to be equidistant from the origin and the $xz$-plane? Make sure that the relationship you state is valid for positive and negative values of $a$, $b$, and $c$.

b. What relationship must hold for the point $\mathbf{p} = (a, b, c)$ to be farther from the origin than from the $xz$-plane? Make sure that the relationship you state is valid for positive and negative values of $a$, $b$, and $c$.

## Hint

The distance from $\mathbf{p}$ to the origin is $\sqrt{a^2 + b^2 + c^2}$ and the distance to the $xz$-plane is $|b|$.

## Solution

a. Equidistant means $\sqrt{a^2 + b^2 + c^2} = |b|$. Squaring, $a^2 + b^2 + c^2 = b^2$, so $a^2 + c^2 = 0$, which forces $a = c = 0$. Thus the point must lie on the $y$-axis (any $b$, positive or negative).

b. Farther from the origin means $\sqrt{a^2 + b^2 + c^2} > |b|$, which is equivalent to $a^2 + c^2 > 0$. Thus $a$ and $c$ must not both be zero, while $b$ is unrestricted. Squaring is valid here because both distances are nonnegative, so the condition holds for every sign of $a, b, c$.
