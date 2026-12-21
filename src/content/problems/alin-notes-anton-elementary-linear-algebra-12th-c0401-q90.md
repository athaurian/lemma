---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q90"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 90
question_label: "7.2 Exercise 9"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q90.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–14, find a matrix $P$ that orthogonally diagonalizes $A$, and determine $P^{-1}AP$.

$$A = \begin{bmatrix} -2 & 0 & -36 \\ 0 & -3 & 0 \\ -36 & 0 & -23 \end{bmatrix}$$

## Hint

The middle standard basis vector is an eigenvector. The remaining eigenvalues come from the $2 \times 2$ block formed by rows and columns $1$ and $3$.

## Solution

The vector $\mathbf{e}_2 = (0,1,0)^T$ satisfies $A\mathbf{e}_2 = -3\mathbf{e}_2$, so $\lambda = -3$ is an eigenvalue.

On the coordinates $1$ and $3$, the matrix acts as $B = \begin{bmatrix} -2 & -36 \\ -36 & -23 \end{bmatrix}$, whose trace is $-25$ and determinant is $46 - 1296 = -1250$. Hence its eigenvalues are
$$\lambda = \frac{-25 \pm \sqrt{625 + 5000}}{2} = \frac{-25 \pm 75}{2},$$
which are $25$ and $-50$.

For $\lambda = 25$: $(B - 25I)\mathbf{x} = 0$ gives $3x + 4z = 0$, so $\mathbf{u}_1 = \frac{1}{5}(4,0,-3)^T$.

For $\lambda = -50$: $(B + 50I)\mathbf{x} = 0$ gives $4x - 3z = 0$, so $\mathbf{u}_2 = \frac{1}{5}(3,0,4)^T$.

For $\lambda = -3$: $\mathbf{u}_3 = (0,1,0)^T$.

The three unit eigenvectors are mutually orthogonal, hence
$$P = \begin{bmatrix} 4/5 & 3/5 & 0 \\ 0 & 0 & 1 \\ -3/5 & 4/5 & 0 \end{bmatrix}, \qquad P^{-1}AP = P^TAP = \begin{bmatrix} 25 & 0 & 0 \\ 0 & -50 & 0 \\ 0 & 0 & -3 \end{bmatrix}.$$
