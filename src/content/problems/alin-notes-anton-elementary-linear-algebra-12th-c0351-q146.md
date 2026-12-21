---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 146
question_label: "6.2 Exercise 51"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q146.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_A : R^2 \to R^2$ be multiplication by

$$A = \begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}$$

and let $x = (1, 1)$.

a. Assuming that $R^2$ has the Euclidean inner product, find all vectors $v$ in $R^2$ such that $\langle x, v\rangle = \langle T_A(x), T_A(v)\rangle$.

b. Assuming that $R^2$ has the weighted Euclidean inner product $\langle u, v\rangle = 2u_1v_1+3u_2v_2$, find all vectors $v$ in $R^2$ such that $\langle x, v\rangle = \langle T_A(x), T_A(v)\rangle$.

## Hint

Compute $T_A(x) = Ax$ and $T_A(v) = Av$ first, then equate the two inner products.

## Solution

We have $Ax = (2, 0)$ and $Av = (v_1+v_2, -v_1+v_2)$.

a. $\langle x,v\rangle = v_1+v_2$ and $\langle Ax,Av\rangle = 2(v_1+v_2)$. Equality gives $v_1+v_2 = 0$, so $v = t(1,-1)$ for $t \in R$.

b. $\langle x,v\rangle = 2v_1+3v_2$ and $\langle Ax,Av\rangle = 2\cdot 2(v_1+v_2) + 3\cdot 0 = 4v_1+4v_2$. Equality gives $2v_1+v_2 = 0$, so $v = t(1,-2)$ for $t \in R$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q146.py` checks both solution spaces.
