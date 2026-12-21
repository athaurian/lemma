---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 48
question_label: "6.1 Exercise 5"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q48.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 363 / book p. 349)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, find a matrix that generates the stated weighted inner product on $R^2$.

$$\langle u, v\rangle = 2u_1v_1 + 3u_2v_2$$

## Hint

Look for a diagonal matrix $A$ with $A^TA = \operatorname{diag}(2,3)$.

## Solution

Take $A = \begin{bmatrix} \sqrt2 & 0 \\ 0 & \sqrt3 \end{bmatrix}$. Then

$$A^TA = \begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix},$$

so $\langle u,v\rangle = (Au)\cdot(Av) = 2u_1v_1+3u_2v_2$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q48.py` checks $A^TA$.
