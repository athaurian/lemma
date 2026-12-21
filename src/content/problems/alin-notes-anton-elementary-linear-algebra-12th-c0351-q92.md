---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 92
question_label: "6.1 Exercise T1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q92.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 365 / book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Confirm that the following matrix generates an inner product.

$$A = \begin{bmatrix} 5 & 8 & 6 & -13 \\ 3 & -1 & 0 & -9 \\ 0 & 1 & -1 & 0 \\ 2 & 4 & 3 & -5 \end{bmatrix}$$

b. For the following vectors, use the inner product in part (a) to compute $\langle u, v\rangle$, first by Formula (5) and then by Formula (6).

$$u = \begin{bmatrix} 1 \\ -2 \\ 0 \\ 3 \end{bmatrix} \quad \text{and} \quad v = \begin{bmatrix} 0 \\ 1 \\ -1 \\ 2 \end{bmatrix}$$

## Hint

$A$ generates an inner product exactly when it is invertible, and $\langle u,v\rangle = (Au)\cdot(Av) = v^TA^TAu$.

## Solution

a. $\det(A) = 1 \neq 0$, so $A$ is invertible and $\langle u,v\rangle = Au\cdot Av$ is an inner product (Exercise 47).

b. First compute

$$Au = \begin{bmatrix} -50 \\ -22 \\ -2 \\ -21 \end{bmatrix}, \quad Av = \begin{bmatrix} -24 \\ -19 \\ 2 \\ -9 \end{bmatrix}.$$

By Formula (5),

$$\langle u,v\rangle = Au\cdot Av = (-50)(-24)+(-22)(-19)+(-2)(2)+(-21)(-9) = 1200+418-4+189 = 1803.$$

By Formula (6), $\langle u,v\rangle = v^TA^TAu = (Av)\cdot(Au)$, which gives the same value $1803$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q92.py` checks the determinant and both computations.
