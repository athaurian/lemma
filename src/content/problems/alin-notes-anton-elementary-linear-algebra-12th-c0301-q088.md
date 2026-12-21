---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q088"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 88
question_label: "5.1 Exercise 23"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q088.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be a $2 \times 2$ matrix, and call a line through the origin of $\mathbb{R}^{2}$ invariant under $A$ if $A\mathbf{x}$ lies on the line when $\mathbf{x}$ does. Find equations for all lines in $\mathbb{R}^{2}$, if any, that are invariant under the given matrix.

a. $A = \begin{bmatrix} 4 & -1 \\ 2 & 1 \end{bmatrix}$

b. $A = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$

## Hint

A line through the origin is spanned by a vector $\mathbf{v}$. It is invariant exactly when $A\mathbf{v}$ is a scalar multiple of $\mathbf{v}$, so invariant lines are the lines spanned by real eigenvectors.

## Solution

**a.** $A = \begin{bmatrix} 4 & -1 \\ 2 & 1 \end{bmatrix}$:

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 4 & 1 \\ -2 & \lambda - 1 \end{vmatrix} = (\lambda - 4)(\lambda - 1) + 2 = \lambda^{2} - 5\lambda + 6 = (\lambda - 2)(\lambda - 3).$$

The eigenvalues are $2$ and $3$. For $\lambda = 2$: $2I - A = \begin{bmatrix} -2 & 1 \\ -2 & 1 \end{bmatrix}$ gives $2x_{1} - x_{2} = 0$, that is, the line $y = 2x$. For $\lambda = 3$: $3I - A = \begin{bmatrix} -1 & 1 \\ -2 & 2 \end{bmatrix}$ gives $x_{1} - x_{2} = 0$, that is, the line $y = x$.

So the invariant lines are $y = 2x$ and $y = x$.

**b.** $A = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$:

$$\det(\lambda I - A) = \begin{vmatrix} \lambda & -1 \\ 1 & \lambda \end{vmatrix} = \lambda^{2} + 1.$$

There are no real eigenvalues (the roots are $\pm i$), so $A$ has no real eigenvectors and hence no invariant lines in $\mathbb{R}^{2}$.
