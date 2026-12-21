---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q070"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 70
question_label: "5.1 Exercise 5"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q070.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part of Exercises 5–6, find the characteristic equation, the eigenvalues, and bases for the eigenspaces of the matrix.

a. $\begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$

b. $\begin{bmatrix} -2 & -7 \\ 1 & 2 \end{bmatrix}$

c. $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$

d. $\begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix}$

## Hint

Solve $\det(\lambda I - A) = 0$ for the eigenvalues, then find a basis of the null space of $\lambda I - A$ for each eigenvalue.

## Solution

**a.** $A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$:

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 1 & -4 \\ -2 & \lambda - 3 \end{vmatrix} = (\lambda - 1)(\lambda - 3) - 8 = \lambda^{2} - 4\lambda - 5 = (\lambda - 5)(\lambda + 1).$$

The characteristic equation is $(\lambda - 5)(\lambda + 1) = 0$, so the eigenvalues are $\lambda = 5$ and $\lambda = -1$.

For $\lambda = 5$: $5I - A = \begin{bmatrix} 4 & -4 \\ -2 & 2 \end{bmatrix}$ gives $x_{1} - x_{2} = 0$, so a basis is $\{(1, 1)\}$.

For $\lambda = -1$: $-I - A = \begin{bmatrix} -2 & -4 \\ -2 & -4 \end{bmatrix}$ gives $x_{1} + 2x_{2} = 0$, so a basis is $\{(-2, 1)\}$.

**b.** $A = \begin{bmatrix} -2 & -7 \\ 1 & 2 \end{bmatrix}$:

$$\det(\lambda I - A) = \begin{vmatrix} \lambda + 2 & 7 \\ -1 & \lambda - 2 \end{vmatrix} = (\lambda + 2)(\lambda - 2) + 7 = \lambda^{2} + 3.$$

The characteristic equation is $\lambda^{2} + 3 = 0$, which has no real solutions. Thus $A$ has no real eigenvalues (over the complex numbers they are $\pm \sqrt{3}\,i$).

**c.** $A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I$:

$$\det(\lambda I - A) = (\lambda - 1)^{2}.$$

The characteristic equation is $(\lambda - 1)^{2} = 0$, so $\lambda = 1$ is the only eigenvalue. Since $I - A = 0$, every vector in $\mathbb{R}^{2}$ is an eigenvector, and a basis for the eigenspace is $\{(1, 0), (0, 1)\}$.

**d.** $A = \begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix}$ is upper triangular, so

$$\det(\lambda I - A) = (\lambda - 1)^{2}.$$

The characteristic equation is $(\lambda - 1)^{2} = 0$, so $\lambda = 1$. For $\lambda = 1$: $I - A = \begin{bmatrix} 0 & 2 \\ 0 & 0 \end{bmatrix}$ gives $x_{2} = 0$, so a basis is $\{(1, 0)\}$.
