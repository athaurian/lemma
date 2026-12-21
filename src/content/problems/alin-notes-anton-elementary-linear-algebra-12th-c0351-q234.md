---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q234"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 234
question_label: "6.4 Exercise 26"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q234.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $W$ be the line with parametric equations

$$x = 2t, \quad y = -t, \quad z = 4t.$$

a. Find a basis for $W$.

b. Find the standard matrix for the orthogonal projection on $W$.

## Hint

The line is spanned by its direction vector. For (b) use $P = \frac{dd^T}{d\cdot d}$.

## Solution

a. $W = \operatorname{span}\{(2,-1,4)\}$, so a basis is $\{(2,-1,4)\}$.

b. With $d = (2,-1,4)$ and $d\cdot d = 21$,

$$P = \frac{1}{21}\begin{bmatrix} 4 & -2 & 8 \\ -2 & 1 & -4 \\ 8 & -4 & 16 \end{bmatrix}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q234.py` checks the projection matrix and $Pd = d$.
