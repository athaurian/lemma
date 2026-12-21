---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q071"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 71
question_label: "5.1 Exercise 6"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q071.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part of Exercises 5–6, find the characteristic equation, the eigenvalues, and bases for the eigenspaces of the matrix.

a. $\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$

b. $\begin{bmatrix} 2 & -3 \\ 0 & 2 \end{bmatrix}$

c. $\begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$

d. $\begin{bmatrix} 1 & 2 \\ -2 & -1 \end{bmatrix}$

## Hint

Solve $\det(\lambda I - A) = 0$ for the eigenvalues, then find a basis of the null space of $\lambda I - A$ for each eigenvalue.

## Solution

**a.** $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$:

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 2 & -1 \\ -1 & \lambda - 2 \end{vmatrix} = (\lambda - 2)^{2} - 1 = \lambda^{2} - 4\lambda + 3 = (\lambda - 1)(\lambda - 3).$$

The characteristic equation is $(\lambda - 1)(\lambda - 3) = 0$, so the eigenvalues are $\lambda = 1$ and $\lambda = 3$.

For $\lambda = 1$: $I - A = \begin{bmatrix} -1 & -1 \\ -1 & -1 \end{bmatrix}$ gives $x_{1} + x_{2} = 0$, so a basis is $\{(-1, 1)\}$.

For $\lambda = 3$: $3I - A = \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}$ gives $x_{1} - x_{2} = 0$, so a basis is $\{(1, 1)\}$.

**b.** $A = \begin{bmatrix} 2 & -3 \\ 0 & 2 \end{bmatrix}$ is upper triangular, so

$$\det(\lambda I - A) = (\lambda - 2)^{2}.$$

The characteristic equation is $(\lambda - 2)^{2} = 0$, so $\lambda = 2$. For $\lambda = 2$: $2I - A = \begin{bmatrix} 0 & 3 \\ 0 & 0 \end{bmatrix}$ gives $x_{2} = 0$, so a basis is $\{(1, 0)\}$.

**c.** $A = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix} = 2I$:

$$\det(\lambda I - A) = (\lambda - 2)^{2}.$$

The characteristic equation is $(\lambda - 2)^{2} = 0$, so $\lambda = 2$. Since $2I - A = 0$, every vector in $\mathbb{R}^{2}$ is an eigenvector, and a basis for the eigenspace is $\{(1, 0), (0, 1)\}$.

**d.** $A = \begin{bmatrix} 1 & 2 \\ -2 & -1 \end{bmatrix}$:

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 1 & -2 \\ 2 & \lambda + 1 \end{vmatrix} = (\lambda - 1)(\lambda + 1) + 4 = \lambda^{2} + 3.$$

The characteristic equation is $\lambda^{2} + 3 = 0$, which has no real solutions. Thus $A$ has no real eigenvalues (over the complex numbers they are $\pm \sqrt{3}\,i$).
