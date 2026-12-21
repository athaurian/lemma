---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 57
question_label: "6.1 Exercise 14"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q57.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–14, a weighted Euclidean inner product on $R^2$ is given for the vectors $u = (u_1, u_2)$ and $v = (v_1, v_2)$. Find a matrix that generates it.

$$\langle u, v\rangle = 4u_1v_1 + 6u_2v_2$$

## Hint

Use a diagonal matrix with the square roots of the weights on the diagonal.

## Solution

Take $A = \begin{bmatrix} 2 & 0 \\ 0 & \sqrt6 \end{bmatrix}$. Then $A^TA = \begin{bmatrix} 4 & 0 \\ 0 & 6 \end{bmatrix}$, so $(Au)\cdot(Av) = 4u_1v_1+6u_2v_2$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q57.py` checks $A^TA$.
