---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 152
question_label: "7.3 Exercise 36"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

36. Prove: If $b \neq 0$, then the cross product term can be eliminated from the quadratic form $ax^2 + 2bxy + cy^2$ by rotating the coordinate axes through an angle $\theta$ that satisfies the equation
$$\cot 2\theta = \frac{a - c}{2b}.$$

## Hint

Substitute $x = u\cos\theta - v\sin\theta$ and $y = u\sin\theta + v\cos\theta$, then set the coefficient of $uv$ equal to zero.

## Solution

Under the rotation $x = u\cos\theta - v\sin\theta$, $y = u\sin\theta + v\cos\theta$, expand
$$ax^2 + 2bxy + cy^2 = (a\cos^2\theta + 2b\sin\theta\cos\theta + c\sin^2\theta)u^2 + \left[2(c - a)\sin\theta\cos\theta + 2b(\cos^2\theta - \sin^2\theta)\right]uv + (a\sin^2\theta - 2b\sin\theta\cos\theta + c\cos^2\theta)v^2.$$
Using $2\sin\theta\cos\theta = \sin 2\theta$ and $\cos^2\theta - \sin^2\theta = \cos 2\theta$, the coefficient of $uv$ is
$$(c - a)\sin 2\theta + 2b\cos 2\theta.$$
The cross product term is eliminated exactly when this coefficient is zero:
$$(a - c)\sin 2\theta = 2b\cos 2\theta.$$
Since $b \neq 0$, a solution cannot have $\sin 2\theta = 0$, because then $\cos 2\theta = \pm 1$ and the equation would read $0 = \pm 2b$. Dividing by $2b\sin 2\theta$ gives
$$\cot 2\theta = \frac{a - c}{2b},$$
as required.
