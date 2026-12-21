---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 41
question_label: "T1"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

T1. Consider the matrix

$$A = \begin{bmatrix} 1 & 1 \\ 1 & 1 + \epsilon \end{bmatrix}$$

in which $\epsilon > 0$. Since $\det(A) = \epsilon \neq 0$, it follows from Theorem 2.3.8 that $A$ is invertible. Compute $\det(A)$ for various small nonzero values of $\epsilon$ until you find a value that produces $\det(A) = 0$, thereby leading you to conclude erroneously that $A$ is not invertible. Discuss the cause of this.

## Hint

The exact determinant is $\epsilon$. Think about what happens to $1 + \epsilon$ when $\epsilon$ is smaller than the spacing between machine numbers near $1$.

## Solution

Exactly, $\det(A) = 1(1 + \epsilon) - 1 \cdot 1 = \epsilon$.

In double precision the spacing between representable numbers near $1$ is $2^{-52} \approx 2.2 \times 10^{-16}$. For example, with $\epsilon = 10^{-17}$ the computer rounds $1 + \epsilon$ to $1$, and then

$$\det(A) = 1 \cdot 1 - 1 \cdot 1 = 0.$$

This is catastrophic cancellation. The two products being subtracted are nearly equal, so the small difference $\epsilon$ is lost when it falls below the rounding error of the sum $1 + \epsilon$. The determinant itself is well conditioned here, but the naive formula subtracts two rounded quantities of size about $1$. The cure is to compute the determinant from a formula that avoids the cancellation, such as $\epsilon$ itself after factoring, or to use an LU factorization with pivoting.
