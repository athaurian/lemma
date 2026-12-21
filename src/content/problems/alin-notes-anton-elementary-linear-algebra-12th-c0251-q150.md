---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 150
question_label: "4.8 Exercise 31"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q150.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 289 / book p. 275)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Find all $2 \times 2$ matrices whose null space is the line $3x - 5y = 0$.

b. Describe the null spaces of the following matrices:
$$A = \begin{bmatrix} 1 & 4 \\ 0 & 5 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 0 \\ 0 & 5 \end{bmatrix}, \quad C = \begin{bmatrix} 6 & 2 \\ 3 & 1 \end{bmatrix}, \quad D = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$$

## Hint

The line $3x - 5y = 0$ is spanned by $(5, 3)$, so each row of the matrix must be orthogonal to it. For (b) look at the determinant of each matrix.

## Solution

**a.** The line consists of the multiples of $(5, 3)$, so we need $M(5, 3) = \mathbf{0}$ with $M \neq 0$. For $M = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ this means $5a + 3b = 0$ and $5c + 3d = 0$, that is, each row is a multiple of $(3, -5)$:
$$M = \begin{bmatrix} 3s & -5s \\ 3t & -5t \end{bmatrix}, \qquad (s, t) \neq (0, 0).$$
(Equivalently, the rows are nonzero multiples of $(3, -5)$.)

**b.**
- $A$: $\det A = 5 \neq 0$, so the null space is $\{\mathbf{0}\}$.
- $B$: $\det B = 5 \neq 0$, so the null space is $\{\mathbf{0}\}$.
- $C$: $\det C = 0$ and the rows are multiples of $(3, 1)$, so the null space is the line $3x + y = 0$, spanned by $(1, -3)$.
- $D$: the zero matrix, so the null space is all of $\mathbb{R}^2$.
