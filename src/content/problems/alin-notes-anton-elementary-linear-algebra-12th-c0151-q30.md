---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q30.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

30. Show that the matrix

$$A = \begin{bmatrix} \cos\theta & \sin\theta & 0 \\ -\sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

is invertible for all values of $\theta$; then find $A^{-1}$ using Theorem 2.3.6.

## Hint

Compute $\det(A)$ with the identity $\cos^2\theta + \sin^2\theta = 1$, then use $A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A)$.

## Solution

Expanding along the third row,

$$\det(A) = 1 \cdot \begin{vmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{vmatrix} = \cos^2\theta + \sin^2\theta = 1.$$

Since the determinant is $1$ for every $\theta$, the matrix is invertible for all $\theta$. The cofactor matrix is the transpose of $A$ up to signs, and since $\det(A) = 1$,

$$A^{-1} = \operatorname{adj}(A) = \begin{bmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix} = A^{T}.$$

Geometrically, $A$ is a rotation about the $z$-axis, and its inverse is the rotation by $-\theta$.
