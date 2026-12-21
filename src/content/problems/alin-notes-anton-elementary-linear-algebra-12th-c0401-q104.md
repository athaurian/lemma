---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q104"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 104
question_label: "7.2 Exercise 23"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q104.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_A: \mathbb{R}^2 \to \mathbb{R}^2$ be multiplication by $A$. Find two orthogonal unit vectors $\mathbf{u}_1$ and $\mathbf{u}_2$ such that $T_A(\mathbf{u}_1)$ and $T_A(\mathbf{u}_2)$ are orthogonal.

a. $A = \begin{bmatrix} -1 & 1 \\ 1 & 1 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$

## Hint

Use $(A\mathbf{u}_1) \cdot (A\mathbf{u}_2) = \mathbf{u}_1^T A^T A \mathbf{u}_2$. It suffices to take orthonormal eigenvectors of the symmetric matrix $A^T A$.

## Solution

Since $(A\mathbf{u}_1) \cdot (A\mathbf{u}_2) = \mathbf{u}_1^T A^T A \mathbf{u}_2$, the images are orthogonal when $\mathbf{u}_1$ and $\mathbf{u}_2$ are orthonormal eigenvectors of $A^T A$.

**a.** $A^T A = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix} = 2I$, so every orthonormal pair works. Take
$$\mathbf{u}_1 = (1,0)^T, \qquad \mathbf{u}_2 = (0,1)^T.$$
Then $A\mathbf{u}_1 = (-1,1)^T$ and $A\mathbf{u}_2 = (1,1)^T$, which are orthogonal.

**b.** $A^T A = \begin{bmatrix} 5 & 4 \\ 4 & 5 \end{bmatrix}$, with orthonormal eigenvectors
$$\mathbf{u}_1 = \frac{1}{\sqrt{2}}(1,1)^T, \qquad \mathbf{u}_2 = \frac{1}{\sqrt{2}}(1,-1)^T.$$
Then $A\mathbf{u}_1 = \frac{3}{\sqrt{2}}(1,1)^T$ and $A\mathbf{u}_2 = \frac{1}{\sqrt{2}}(-1,1)^T$, which are orthogonal.
