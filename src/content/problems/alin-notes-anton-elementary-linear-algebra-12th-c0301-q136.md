---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q136"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 136
question_label: "5.2 Exercise 30"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q136.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 30–33, find the standard matrix $A$ for the given linear operator, and determine whether that matrix is diagonalizable. If diagonalizable, find a matrix $P$ that diagonalizes $A$.

$$T(x_1, x_2) = (2x_1 - x_2, x_1 + x_2)$$

## Hint

The standard matrix has the images of $\mathbf{e}_1$ and $\mathbf{e}_2$ as its columns. Then compute the characteristic polynomial and its discriminant.

## Solution

The standard matrix is

$$A = \begin{bmatrix} 2 & -1 \\ 1 & 1 \end{bmatrix},$$

since $T(\mathbf{e}_1) = (2, 1)$ and $T(\mathbf{e}_2) = (-1, 1)$.

The characteristic polynomial is

$$\det(A - \lambda I) = \begin{vmatrix} 2 - \lambda & -1 \\ 1 & 1 - \lambda \end{vmatrix} = (2 - \lambda)(1 - \lambda) + 1 = \lambda^2 - 3\lambda + 3.$$

Its discriminant is $(-3)^2 - 4 \cdot 3 = -3 < 0$, so the eigenvalues

$$\lambda = \frac{3 \pm i\sqrt{3}}{2}$$

are nonreal. Over the real numbers $A$ has no eigenvalues, so it has no real eigenvectors and cannot be diagonalized. Thus $A$ is not diagonalizable.
