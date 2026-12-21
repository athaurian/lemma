---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 36
question_label: "TF"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["True", "True", "False", "True", "True", "False", "False", "False", "True", "True"]
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 186 / book p. 172)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(j) determine whether the statement is true or false, and justify your answer.

(a) If each component of a vector in $R^3$ is doubled, the norm of that vector is doubled.

(b) In $R^2$, the vectors of norm 5 whose initial points are at the origin have terminal points lying on a circle of radius 5 centered at the origin.

(c) Every vector in $R^n$ has a positive norm.

(d) If $\mathbf{v}$ is a nonzero vector in $R^n$, there are exactly two unit vectors that are parallel to $\mathbf{v}$.

(e) If $\|\mathbf{u}\| = 2$, $\|\mathbf{v}\| = 1$, and $\mathbf{u}\cdot\mathbf{v} = 1$, then the angle between $\mathbf{u}$ and $\mathbf{v}$ is $\pi/3$ radians.

(f) The expressions $(\mathbf{u}\cdot\mathbf{v}) + \mathbf{w}$ and $\mathbf{u}\cdot(\mathbf{v} + \mathbf{w})$ are both meaningful and equal to each other.

(g) If $\mathbf{u}\cdot\mathbf{v} = \mathbf{u}\cdot\mathbf{w}$, then $\mathbf{v} = \mathbf{w}$.

(h) If $\mathbf{u}\cdot\mathbf{v} = 0$, then either $\mathbf{u} = \mathbf{0}$ or $\mathbf{v} = \mathbf{0}$.

(i) In $R^2$, if $\mathbf{u}$ lies in the first quadrant and $\mathbf{v}$ lies in the third quadrant, then $\mathbf{u}\cdot\mathbf{v}$ cannot be positive.

(j) For all vectors $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ in $R^n$, we have

$$\|\mathbf{u} + \mathbf{v} + \mathbf{w}\| \leq \|\mathbf{u}\| + \|\mathbf{v}\| + \|\mathbf{w}\|.$$

## Hint

For a universal claim, test a simple counterexample. For an inequality, think of the triangle inequality.

## Solution

(a) True. $\|2\mathbf{v}\| = |2|\|\mathbf{v}\| = 2\|\mathbf{v}\|$.

(b) True. The terminal point of such a vector is at distance 5 from the origin, which is exactly the circle of radius 5.

(c) False. The zero vector has norm $0$, which is not positive.

(d) True. The two unit vectors parallel to $\mathbf{v}$ are $\pm\frac{\mathbf{v}}{\|\mathbf{v}\|}$.

(e) True. $\cos\theta = \frac{1}{2 \cdot 1} = \frac{1}{2}$, so $\theta = \pi/3$.

(f) False. $(\mathbf{u}\cdot\mathbf{v}) + \mathbf{w}$ is a vector and $\mathbf{u}\cdot(\mathbf{v} + \mathbf{w})$ is a scalar, so they cannot be equal.

(g) False. $\mathbf{u}\cdot(\mathbf{v} - \mathbf{w}) = 0$ also holds when $\mathbf{u} = \mathbf{0}$ or when $\mathbf{v} - \mathbf{w}$ is orthogonal to $\mathbf{u}$, without $\mathbf{v} = \mathbf{w}$.

(h) False. Nonzero orthogonal vectors satisfy $\mathbf{u}\cdot\mathbf{v} = 0$, for example $(1, 0)$ and $(0, 1)$.

(i) True. In the first quadrant both components of $\mathbf{u}$ are nonnegative (and not all zero), and in the third quadrant both components of $\mathbf{v}$ are nonpositive, so every nonzero term of the dot product is $\leq 0$, and at least one is strictly negative.

(j) True. Apply the triangle inequality twice: $\|\mathbf{u} + \mathbf{v} + \mathbf{w}\| \leq \|\mathbf{u} + \mathbf{v}\| + \|\mathbf{w}\| \leq \|\mathbf{u}\| + \|\mathbf{v}\| + \|\mathbf{w}\|$.
