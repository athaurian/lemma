---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 49
question_label: "6.1 Exercise 6"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q49.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 363 / book p. 349)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, find a matrix that generates the stated weighted inner product on $R^2$.

$$\langle u, v\rangle = \tfrac{1}{2}u_1v_1 + 5u_2v_2$$

## Hint

Use a diagonal matrix whose diagonal entries are the square roots of the weights.

## Solution

Take $A = \begin{bmatrix} 1/\sqrt2 & 0 \\ 0 & \sqrt5 \end{bmatrix}$. Then

$$A^TA = \begin{bmatrix} 1/2 & 0 \\ 0 & 5 \end{bmatrix},$$

so $\langle u,v\rangle = (Au)\cdot(Av) = \tfrac12u_1v_1+5u_2v_2$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q49.py` checks $A^TA$.
