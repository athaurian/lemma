---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 124
question_label: "6.2 Exercise 29"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q124.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 373 / book p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 29–30, assume that $R^n$ has the Euclidean inner product.

a. Let $W$ be the line in $R^2$ with equation $y = 2x$. Find an equation for $W^\perp$.

b. Let $W$ be the plane in $R^3$ with equation $x - 2y - 3z = 0$. Find parametric equations for $W^\perp$.

## Hint

For a line, $W^\perp$ is the perpendicular line through the origin. For a plane, $W^\perp$ is the line spanned by its normal vector.

## Solution

a. The line $W$ has direction $(1,2)$. A vector $(x,y)$ in $W^\perp$ satisfies $x+2y = 0$, so $W^\perp$ is the line $y = -x/2$, or equivalently $x+2y = 0$.

b. The normal vector of the plane is $(1,-2,-3)$, so $W^\perp = \operatorname{span}\{(1,-2,-3)\}$ and parametric equations are

$$x = t, \quad y = -2t, \quad z = -3t.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q124.py` checks the directions and the plane equation.
