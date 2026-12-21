---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q235"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 235
question_label: "6.4 Exercise 27"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q235.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the orthogonal projection of $u = (5, 6, 7, 2)$ on the solution space of the homogeneous linear system

$$x_1+x_2+x_3 = 0, \quad 2x_2+x_3+x_4 = 0.$$

## Hint

Find a basis of the solution space, orthonormalize it, and project $u$ on the resulting orthonormal basis.

## Solution

The coefficient matrix is $\begin{bmatrix} 1 & 1 & 1 & 0 \\ 0 & 2 & 1 & 1 \end{bmatrix}$ with rank 2, and a basis of its null space is

$$\{(-1/2,-1/2,1,0),\ (1/2,-1/2,0,1)\}.$$

Orthonormalizing and projecting $u$ gives

$$\operatorname{proj} u = (0, -1, 1, 1).$$

Check: $(0,-1,1,1)$ satisfies both equations, and $u-\operatorname{proj} u = (5,7,6,1) = 5(1,1,1,0)+(0,2,1,1)$ lies in the row space, so it is orthogonal to the solution space.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q235.py` checks the projection, the equations, and orthogonality.
