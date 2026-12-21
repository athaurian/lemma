---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q133"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 19
question_label: "19"
language: "en"
topics:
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

19. Let $\mathbf{r}_0 = (x_0, y_0)$ be a fixed vector in $R^2$. In each part, describe in words the set of all vectors $\mathbf{r} = (x, y)$ that satisfy the stated condition.

a. $\|\mathbf{r} - \mathbf{r}_0\| = 1$ b. $\|\mathbf{r} - \mathbf{r}_0\| \leq 1$ c. $\|\mathbf{r} - \mathbf{r}_0\| > 1$

## Hint

$\|\mathbf{r} - \mathbf{r}_0\|$ is the distance from $\mathbf{r}$ to the fixed point $\mathbf{r}_0$.

## Solution

The quantity $\|\mathbf{r} - \mathbf{r}_0\|$ is the distance from the point $(x, y)$ to $(x_0, y_0)$.

a. The set of points at distance exactly $1$: the circle of radius $1$ centered at $\mathbf{r}_0$.

b. The set of points at distance at most $1$: the closed disk (circle plus interior) of radius $1$ centered at $\mathbf{r}_0$.

c. The set of points at distance greater than $1$: the exterior of the closed disk, everything outside the circle of radius $1$.
