---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q149"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 149
question_label: "7.3 Exercise 33"
points: null
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q149.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

33. In statistics, the quantities
$$\bar{x} = \frac{1}{n}(x_1 + x_2 + \cdots + x_n)$$
$$s_x^2 = \frac{1}{n - 1}\left[(x_1 - \bar{x})^2 + (x_2 - \bar{x})^2 + \cdots + (x_n - \bar{x})^2\right]$$
are called, respectively, the sample mean and sample variance of $x = (x_1, x_2, \ldots, x_n)$.

a. Express the quadratic form $s_x^2$ in the matrix notation $x^{T}Ax$, where $A$ is symmetric.

b. Is $s_x^2$ a positive definite quadratic form? Explain.

## Hint

The vector of deviations is $x - \bar{x}\mathbf{1} = (I - \frac{1}{n}J)x$, where $J$ is the all-ones matrix. Use that $I - \frac{1}{n}J$ is symmetric and idempotent.

## Solution

**a.** Let $J$ be the $n \times n$ matrix of all 1's and $I$ the identity. Since $\bar{x}\mathbf{1} = \frac{1}{n}Jx$,
$$x - \bar{x}\mathbf{1} = \left(I - \frac{1}{n}J\right)x,$$
and $I - \frac{1}{n}J$ is symmetric with $\left(I - \frac{1}{n}J\right)^2 = I - \frac{1}{n}J$. Hence
$$s_x^2 = \frac{1}{n - 1}\left\| \left(I - \frac{1}{n}J\right)x \right\|^2 = \frac{1}{n - 1}x^{T}\left(I - \frac{1}{n}J\right)x,$$
so
$$A = \frac{1}{n - 1}\left(I - \frac{1}{n}J\right).$$
Its diagonal entries are $\frac{1}{n}$ and its off-diagonal entries are $-\frac{1}{n(n-1)}$.

**b.** No. Since $J\mathbf{1} = n\mathbf{1}$,
$$A\mathbf{1} = \frac{1}{n - 1}(\mathbf{1} - \mathbf{1}) = \mathbf{0},$$
so $s_x^2 = 0$ whenever all $x_i$ are equal, even though $x \neq \mathbf{0}$. The eigenvalues of $A$ are $0$ (with eigenvector $\mathbf{1}$) and $\frac{1}{n-1}$ with multiplicity $n - 1$. Hence $s_x^2$ is positive semidefinite but not positive definite.
