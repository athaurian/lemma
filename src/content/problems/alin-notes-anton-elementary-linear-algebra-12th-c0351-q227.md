---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q227"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 227
question_label: "6.4 Exercise 19"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q227.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–20, use the method of Example 3 to find the standard matrix for the orthogonal projection on the stated subspace of $R^2$. Compare your result to that in Table 3 of Section 1.8.

the $x$-axis

## Hint

Use $P = A(A^TA)^{-1}A^T$ with $A$ a matrix whose columns span the subspace.

## Solution

The $x$-axis is the column space of $A = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$. Since $A^TA = 1$,

$$P = A(A^TA)^{-1}A^T = \begin{bmatrix} 1 \\ 0 \end{bmatrix}\begin{bmatrix} 1 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix},$$

so the projection of $(x,y)$ is $(x,0)$, as expected.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q227.py` checks the projection matrix.
