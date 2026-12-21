---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q084"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 84
question_label: "5.1 Exercise 19"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q084.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part of Exercises 19–20, find the eigenvalues and the corresponding eigenspaces of the stated matrix operator on $\mathbb{R}^{2}$. Use geometric reasoning to find the answers. No computations are needed.

a. Reflection about the line $y = x$.

b. Orthogonal projection onto the $x$-axis.

c. Rotation about the origin through a positive angle of $90^{\circ}$.

d. Contraction with factor $k$ ($0 \le k < 1$).

e. Shear in the $x$-direction by a factor $k$ ($k \neq 0$).

## Hint

An eigenvector is a nonzero vector that the operator sends to a scalar multiple of itself, so look for directions the operator keeps on their own line.

## Solution

**a.** Reflection about $y = x$ has matrix $A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$. Vectors on the line $y = x$ are fixed, so $\lambda = 1$ with eigenspace $\operatorname{span}\{(1, 1)\}$. Vectors on the perpendicular line $y = -x$ are reversed, so $\lambda = -1$ with eigenspace $\operatorname{span}\{(-1, 1)\}$.

**b.** Orthogonal projection onto the $x$-axis has matrix $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$. Vectors on the $x$-axis are unchanged, so $\lambda = 1$ with eigenspace $\operatorname{span}\{(1, 0)\}$. Vectors on the $y$-axis are sent to $\mathbf{0}$, so $\lambda = 0$ with eigenspace $\operatorname{span}\{(0, 1)\}$.

**c.** Rotation through $90^{\circ}$ has matrix $A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$. Every nonzero vector is rotated off its own line, so there are no eigenvectors and no real eigenvalues (the complex eigenvalues are $\pm i$).

**d.** Contraction with factor $k$ is multiplication by $k$, so $A = kI$. Every nonzero vector is an eigenvector: $\lambda = k$ with eigenspace $\mathbb{R}^{2}$.

**e.** Shear in the $x$-direction has matrix $A = \begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$. The only directions preserved are the $x$-axis itself: $\lambda = 1$ with eigenspace $\operatorname{span}\{(1, 0)\}$.
