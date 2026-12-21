---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q228"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 228
question_label: "6.4 Exercise 20"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q228.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–20, use the method of Example 3 to find the standard matrix for the orthogonal projection on the stated subspace of $R^2$. Compare your result to that in Table 3 of Section 1.8.

the $y$-axis

## Hint

Use $P = A(A^TA)^{-1}A^T$ with $A = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$.

## Solution

$$P = \begin{bmatrix} 0 \\ 1 \end{bmatrix}\begin{bmatrix} 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix},$$

so $(x,y)$ projects to $(0,y)$, as expected.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q228.py` checks the projection matrix.
