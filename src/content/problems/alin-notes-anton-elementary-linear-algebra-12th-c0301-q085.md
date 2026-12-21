---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q085"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 85
question_label: "5.1 Exercise 20"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q085.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part of Exercises 19–20, find the eigenvalues and the corresponding eigenspaces of the stated matrix operator on $\mathbb{R}^{2}$. Use geometric reasoning to find the answers. No computations are needed.

a. Reflection about the $y$-axis.

b. Rotation about the origin through a positive angle of $180^{\circ}$.

c. Dilation with factor $k$ ($k > 1$).

d. Expansion in the $y$-direction with factor $k$ ($k > 1$).

e. Shear in the $y$-direction by a factor $k$ ($k \neq 0$).

## Hint

An eigenvector is a nonzero vector that the operator sends to a scalar multiple of itself, so look for directions the operator keeps on their own line.

## Solution

**a.** Reflection about the $y$-axis has matrix $A = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$. Vectors on the $y$-axis are fixed, so $\lambda = 1$ with eigenspace $\operatorname{span}\{(0, 1)\}$. Vectors on the $x$-axis are reversed, so $\lambda = -1$ with eigenspace $\operatorname{span}\{(1, 0)\}$.

**b.** Rotation through $180^{\circ}$ sends every vector $\mathbf{x}$ to $-\mathbf{x}$, so $A = -I$. Thus $\lambda = -1$ with eigenspace $\mathbb{R}^{2}$.

**c.** Dilation with factor $k$ is multiplication by $k$, so $A = kI$. Every nonzero vector is an eigenvector: $\lambda = k$ with eigenspace $\mathbb{R}^{2}$.

**d.** Expansion in the $y$-direction has matrix $A = \begin{bmatrix} 1 & 0 \\ 0 & k \end{bmatrix}$. The $x$-axis is fixed, so $\lambda = 1$ with eigenspace $\operatorname{span}\{(1, 0)\}$. The $y$-axis is stretched by $k$, so $\lambda = k$ with eigenspace $\operatorname{span}\{(0, 1)\}$.

**e.** Shear in the $y$-direction has matrix $A = \begin{bmatrix} 1 & 0 \\ k & 1 \end{bmatrix}$. The only directions preserved are the $y$-axis itself: $\lambda = 1$ with eigenspace $\operatorname{span}\{(0, 1)\}$.
