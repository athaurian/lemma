---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q233"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 233
question_label: "6.4 Exercise 25"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q233.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $W$ be the plane with equation $5x-3y+z = 0$.

a. Find a basis for $W$.

b. Find the standard matrix for the orthogonal projection onto $W$.

## Hint

For (a) solve for $z$ in terms of the free variables $x$ and $y$. For (b) use $P = I - \frac{nn^T}{n\cdot n}$ with $n$ the normal vector.

## Solution

a. With $z = -5x+3y$, taking $(x,y) = (1,0)$ and $(0,1)$ gives the basis

$$\{(1,0,-5),\ (0,1,3)\}.$$

b. The normal vector is $n = (5,-3,1)$ with $n\cdot n = 35$, so

$$P = I-\frac{nn^T}{35} = \begin{bmatrix} 2/7 & 3/7 & -1/7 \\ 3/7 & 26/35 & 3/35 \\ -1/7 & 3/35 & 34/35 \end{bmatrix}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q233.py` checks the basis, the projection matrix, and $Pn = 0$.
