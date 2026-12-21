---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 125
question_label: "6.2 Exercise 30"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 373 / book p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 29–30, assume that $R^n$ has the Euclidean inner product.

a. Let $W$ be the $y$-axis in an $xyz$-coordinate system in $R^3$. Describe the subspace $W^\perp$.

b. Let $W$ be the $yz$-plane of an $xyz$-coordinate system in $R^3$. Describe the subspace $W^\perp$.

## Hint

A vector is in $W^\perp$ when it is orthogonal to every vector of $W$, so its dot product with each spanning vector of $W$ must vanish.

## Solution

a. The $y$-axis is $\operatorname{span}\{(0,1,0)\}$. A vector $(x,y,z)$ is orthogonal to it exactly when $y = 0$, so $W^\perp$ is the $xz$-plane.

b. The $yz$-plane is $\operatorname{span}\{(0,1,0),(0,0,1)\}$. A vector is orthogonal to both exactly when $y = z = 0$, so $W^\perp$ is the $x$-axis.
