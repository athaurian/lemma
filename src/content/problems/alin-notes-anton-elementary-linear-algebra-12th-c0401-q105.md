---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q105"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 105
question_label: "7.2 Exercise 24"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q105.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_A: \mathbb{R}^3 \to \mathbb{R}^3$ be multiplication by $A$. Find two orthogonal unit vectors $\mathbf{u}_1$ and $\mathbf{u}_2$ such that $T_A(\mathbf{u}_1)$ and $T_A(\mathbf{u}_2)$ are orthogonal.

a. $A = \begin{bmatrix} 4 & 2 & 2 \\ 2 & 4 & 2 \\ 2 & 2 & 4 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 1 & 1 \end{bmatrix}$

## Hint

Both matrices are symmetric. Orthonormal eigenvectors that belong to different eigenvalues give orthogonal images, since $A\mathbf{u}_i = \lambda_i \mathbf{u}_i$.

## Solution

**a.** The eigenvalues are $8$ and $2$, with orthonormal eigenvectors
$$\mathbf{u}_1 = \frac{1}{\sqrt{3}}(1,1,1)^T \ (\lambda = 8), \qquad \mathbf{u}_2 = \frac{1}{\sqrt{2}}(1,-1,0)^T \ (\lambda = 2).$$
Then $A\mathbf{u}_1 = 8\mathbf{u}_1$ and $A\mathbf{u}_2 = 2\mathbf{u}_2$, which are orthogonal.

**b.** The eigenvalues are $2$, $1$, and $0$, with orthonormal eigenvectors
$$\frac{1}{\sqrt{2}}(0,1,1)^T, \quad (1,0,0)^T, \quad \frac{1}{\sqrt{2}}(0,1,-1)^T.$$
Take $\mathbf{u}_1 = \frac{1}{\sqrt{2}}(0,1,1)^T$ and $\mathbf{u}_2 = (1,0,0)^T$. Then $A\mathbf{u}_1 = \sqrt{2}(0,1,1)^T$ and $A\mathbf{u}_2 = (1,0,0)^T$, which are orthogonal.
