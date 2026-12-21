---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q087"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 87
question_label: "5.1 Exercise 22"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q087.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part of Exercises 21–22, find the eigenvalues and the corresponding eigenspaces of the stated matrix operator on $\mathbb{R}^{3}$. Use geometric reasoning to find the answers. No computations are needed.

a. Reflection about the $xz$-plane.

b. Orthogonal projection onto the $yz$-plane.

c. Counterclockwise rotation about the positive $y$-axis through an angle of $180^{\circ}$.

d. Dilation with factor $k$ ($k > 1$).

## Hint

An eigenvector is a nonzero vector that the operator sends to a scalar multiple of itself, so look for directions the operator keeps on their own line.

## Solution

**a.** Reflection about the $xz$-plane has matrix $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$. Vectors in the $xz$-plane are fixed, so $\lambda = 1$ with eigenspace $\operatorname{span}\{(1, 0, 0), (0, 0, 1)\}$. Vectors on the $y$-axis are reversed, so $\lambda = -1$ with eigenspace $\operatorname{span}\{(0, 1, 0)\}$.

**b.** Orthogonal projection onto the $yz$-plane has matrix $A = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$. Vectors in the $yz$-plane are fixed, so $\lambda = 1$ with eigenspace $\operatorname{span}\{(0, 1, 0), (0, 0, 1)\}$. Vectors on the $x$-axis are sent to $\mathbf{0}$, so $\lambda = 0$ with eigenspace $\operatorname{span}\{(1, 0, 0)\}$.

**c.** Rotation about the $y$-axis by $180^{\circ}$ has matrix $A = \begin{bmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix}$. The $y$-axis is fixed, so $\lambda = 1$ with eigenspace $\operatorname{span}\{(0, 1, 0)\}$. Vectors in the $xz$-plane are reversed, so $\lambda = -1$ with eigenspace $\operatorname{span}\{(1, 0, 0), (0, 0, 1)\}$.

**d.** Dilation with factor $k$ is multiplication by $k$, so $A = kI$. Every nonzero vector is an eigenvector: $\lambda = k$ with eigenspace $\mathbb{R}^{3}$.
