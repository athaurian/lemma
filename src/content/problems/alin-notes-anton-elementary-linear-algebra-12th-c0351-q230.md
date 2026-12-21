---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q230"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 230
question_label: "6.4 Exercise 22"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q230.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 21–22, use the method of Example 3 to find the standard matrix for the orthogonal projection on the stated subspace of $R^3$. Compare your result to that in Table 4 of Section 1.8.

the $yz$-plane

## Hint

Take $A = \begin{bmatrix} 0 & 0 \\ 1 & 0 \\ 0 & 1 \end{bmatrix}$, whose columns span the $yz$-plane.

## Solution

$A^TA = I_2$, so

$$P = AA^T = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix},$$

so $(x,y,z)$ projects to $(0,y,z)$, as expected.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q230.py` checks the projection matrix.
