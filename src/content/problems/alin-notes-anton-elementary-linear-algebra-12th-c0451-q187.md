---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q187"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 187
question_label: "8.4 Exercise 5"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q187.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 498 / book p. 484)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : \mathbb{R}^{2} \to \mathbb{R}^{3}$ be defined by
$$T\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = \begin{bmatrix} x_1 + 2x_2 \\ -x_1 \\ 0 \end{bmatrix}.$$
a. Find the matrix $[T]_{B',B}$ relative to the bases $B = \{\mathbf{u}_1, \mathbf{u}_2\}$ and $B' = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$, where
$$\mathbf{u}_1 = \begin{bmatrix} 1 \\ 3 \end{bmatrix}, \ \mathbf{u}_2 = \begin{bmatrix} -2 \\ 4 \end{bmatrix}, \qquad \mathbf{v}_1 = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}, \ \mathbf{v}_2 = \begin{bmatrix} 2 \\ 2 \\ 0 \end{bmatrix}, \ \mathbf{v}_3 = \begin{bmatrix} 3 \\ 0 \\ 0 \end{bmatrix}.$$
b. Verify that Formula (5) holds for every vector in $\mathbb{R}^{2}$.

## Hint

Express $T(\mathbf{u}_1) = (7,-1,0)$ and $T(\mathbf{u}_2) = (6,2,0)$ in the basis $B'$.

## Solution

**a.** $T(\mathbf{u}_1) = (7,-1,0)$ and $T(\mathbf{u}_2) = (6,2,0)$. Solving against $B'$ gives
$$T(\mathbf{u}_1) = 0\mathbf{v}_1 - \tfrac12\mathbf{v}_2 + \tfrac83\mathbf{v}_3, \qquad T(\mathbf{u}_2) = 0\mathbf{v}_1 + \mathbf{v}_2 + \tfrac43\mathbf{v}_3,$$
so
$$[T]_{B',B} = \begin{bmatrix} 0 & 0 \\[2pt] -\frac12 & 1 \\[2pt] \frac83 & \frac43 \end{bmatrix}.$$

**b.** For $\mathbf{x} = (x_1,x_2)$ we have $[\mathbf{x}]_B = \left(\frac{2x_1+x_2}{5}, \frac{x_2-3x_1}{10}\right)^{T}$, and
$$[T]_{B',B}[\mathbf{x}]_B = \left(0,\ -\frac{x_1}{2},\ \frac{2x_1+6x_2}{15}\cdot 2\right) = \left(0,\ -\frac{x_1}{2},\ \frac{2(x_1+x_2)}{3}\right).$$
Directly, $T(\mathbf{x}) = (x_1+2x_2,\ -x_1,\ 0)$ has $B'$-coordinates $(0,\ -\frac{x_1}{2},\ \frac{2(x_1+x_2)}{3})$, the same.
