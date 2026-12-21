---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 35
question_label: "Chapter 5 Supplementary Exercise 12"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q35.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. It was shown in Exercise 37 of Section 5.1 that if $A$ is an $n \times n$ matrix, then the coefficient of $\lambda^n$ in the characteristic polynomial of $A$ is 1. (A polynomial with this property is called monic.) Show that the matrix

$$A = \begin{bmatrix} 0 & 0 & 0 & \cdots & 0 & -c_0 \\ 1 & 0 & 0 & \cdots & 0 & -c_1 \\ 0 & 1 & 0 & \cdots & 0 & -c_2 \\ \vdots & \vdots & \vdots & & \vdots & \vdots \\ 0 & 0 & 0 & \cdots & 1 & -c_{n-1} \end{bmatrix}$$

has characteristic polynomial

$$p(\lambda) = c_0 + c_1\lambda + \cdots + c_{n-1}\lambda^{n-1} + \lambda^n.$$

This shows that every monic polynomial is the characteristic polynomial of some matrix. The matrix in this example is called the companion matrix of $p(\lambda)$. [Hint: Evaluate all determinants in the problem by adding a multiple of the second row to the first to introduce a zero at the top of the first column, and then expanding by cofactors along the first column.]

b. Find a matrix with characteristic polynomial

$$p(\lambda) = 1 - 2\lambda + \lambda^2 + 3\lambda^3 + \lambda^4.$$

## Hint

For (a) expand $\det(\lambda I - A)$ along the last row, or induct on $n$ by expanding along the first row after the suggested row operation. For (b) read off $c_0, \ldots, c_{n-1}$ and use the companion matrix.

## Solution

a. Let $A_n$ denote the companion matrix built from $c_0, \ldots, c_{n-1}$ and let $p_n(\lambda) = \det(\lambda I - A_n)$. We prove by induction on $n$ that

$$p_n(\lambda) = \lambda^n + c_{n-1}\lambda^{n-1} + \cdots + c_1\lambda + c_0.$$

For $n = 1$, $A_1 = [-c_0]$ and $p_1(\lambda) = \lambda + c_0$. For $n \ge 2$, the first row of $\lambda I - A_n$ is $(\lambda, 0, \ldots, 0, c_0)$. Expanding along it,

$$p_n(\lambda) = \lambda \det(M) + (-1)^{1+n} c_0 \det(C),$$

where $M$ is obtained by deleting row 1 and column 1, and $C$ by deleting row 1 and column $n$.

The matrix $M$ is exactly $\lambda I - A_{n-1}$ for the companion matrix of $c_1 + c_2\lambda + \cdots + \lambda^{n-1}$, so by induction

$$\det(M) = \lambda^{n-1} + c_{n-1}\lambda^{n-2} + \cdots + c_2\lambda + c_1.$$

The matrix $C$ is upper triangular with every diagonal entry equal to $-1$, so $\det(C) = (-1)^{n-1}$. Hence

$$p_n(\lambda) = \lambda\left(\lambda^{n-1} + c_{n-1}\lambda^{n-2} + \cdots + c_1\right) + (-1)^{1+n}(-1)^{n-1}c_0 = \lambda^n + c_{n-1}\lambda^{n-1} + \cdots + c_1\lambda + c_0,$$

since $(-1)^{2n} = 1$.

b. Here $n = 4$ with $c_0 = 1$, $c_1 = -2$, $c_2 = 1$, $c_3 = 3$, so the companion matrix is

$$\begin{bmatrix} 0 & 0 & 0 & -1 \\ 1 & 0 & 0 & 2 \\ 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & -3 \end{bmatrix}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q35.py` checks the companion-matrix characteristic polynomials for several sizes.
