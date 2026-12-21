---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q96"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q96.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 522)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Let $J : P_n \to P_{n+1}$ be the integration transformation defined by

$$J(p) = \int_0^x (a_0 + a_1t + \cdots + a_nt^n)\,dt = a_0x + \frac{a_1}{2}x^2 + \cdots + \frac{a_n}{n+1}x^{n+1},$$

where $p = a_0 + a_1x + \cdots + a_nx^n$. Find the matrix for $J$ with respect to the standard bases for $P_n$ and $P_{n+1}$.

## Hint

The $k$-th column is the coordinate vector of $J(x^k) = x^{k+1}/(k+1)$ in the standard basis of $P_{n+1}$.

## Solution

For $0 \le k \le n$,

$$J(x^k) = \int_0^x t^k\,dt = \frac{x^{k+1}}{k+1}.$$

Hence the $k$-th column has the single nonzero entry $\frac{1}{k+1}$ in the row of $x^{k+1}$. The matrix has size $(n+2) \times (n+1)$:

$$\begin{bmatrix} 0 & 0 & 0 & \cdots & 0 \\ 1 & 0 & 0 & \cdots & 0 \\ 0 & 1/2 & 0 & \cdots & 0 \\ 0 & 0 & 1/3 & \cdots & 0 \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \cdots & 1/(n+1) \end{bmatrix}.$$
