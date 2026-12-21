---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 31
question_label: "6 Supplementary Exercise 3"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q31.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

3. Let $M_{22}$ have the inner product $\langle U, V\rangle = \operatorname{tr}(U^TV) = \operatorname{tr}(V^TU)$ that was defined in Example 6 of Section 6.1. Describe the orthogonal complement of

a. the subspace of all diagonal matrices.

b. the subspace of symmetric matrices.

## Hint

A matrix $X$ is in the orthogonal complement of a subspace $\mathcal{W}$ when $\operatorname{tr}(W^TX) = 0$ for every $W$ in $\mathcal{W}$. Test with the natural basis of each subspace.

## Solution

Write $X = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$.

**a.** A general diagonal matrix is $D = \begin{bmatrix} p & 0 \\ 0 & q \end{bmatrix}$, and
$$\operatorname{tr}(D^TX) = pa + qd.$$
This vanishes for all $p, q$ exactly when $a = d = 0$. Hence the orthogonal complement consists of the matrices with zero diagonal,
$$\left\{\begin{bmatrix} 0 & b \\ c & 0 \end{bmatrix} : b, c \in \mathbb{R}\right\}.$$

**b.** A general symmetric matrix is $S = \begin{bmatrix} p & r \\ r & q \end{bmatrix}$, and
$$\operatorname{tr}(S^TX) = pa + rb + rc + qd.$$
This vanishes for all $p, q, r$ exactly when the diagonal entries of $X$ are zero and $b + c = 0$. Hence the orthogonal complement consists of the skew-symmetric matrices,
$$\left\{\begin{bmatrix} 0 & b \\ -b & 0 \end{bmatrix} : b \in \mathbb{R}\right\}.$$
