---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q191"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 191
question_label: "8.4 Exercise 9"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q191.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 499 / book p. 485)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $\mathbf{v}_1 = \begin{bmatrix} 1 \\ 3 \end{bmatrix}$ and $\mathbf{v}_2 = \begin{bmatrix} -1 \\ 4 \end{bmatrix}$, and let $A = \begin{bmatrix} 1 & 3 \\ -2 & 5 \end{bmatrix}$ be the matrix for $T : \mathbb{R}^{2} \to \mathbb{R}^{2}$ relative to the basis $B = \{\mathbf{v}_1, \mathbf{v}_2\}$.

a. Find $[T(\mathbf{v}_1)]_B$ and $[T(\mathbf{v}_2)]_B$.

b. Find $T(\mathbf{v}_1)$ and $T(\mathbf{v}_2)$.

c. Find a formula for $T\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right)$.

d. Use the formula obtained in (c) to compute $T\left(\begin{bmatrix} 1 \\ 1 \end{bmatrix}\right)$.

## Hint

The columns of $A$ are the $B$-coordinates of $T(\mathbf{v}_1)$ and $T(\mathbf{v}_2)$, and $T(\mathbf{x}) = [\mathbf{v}_1\ \mathbf{v}_2]\,A\,[\mathbf{x}]_B$.

## Solution

**a.** $[T(\mathbf{v}_1)]_B = \begin{bmatrix} 1 \\ -2 \end{bmatrix}$ and $[T(\mathbf{v}_2)]_B = \begin{bmatrix} 3 \\ 5 \end{bmatrix}$ (the columns of $A$).

**b.** $T(\mathbf{v}_1) = \mathbf{v}_1 - 2\mathbf{v}_2 = (3,-5)$ and $T(\mathbf{v}_2) = 3\mathbf{v}_1 + 5\mathbf{v}_2 = (-2,29)$.

**c.** With $V = [\mathbf{v}_1\ \mathbf{v}_2]$, $T(\mathbf{x}) = VAV^{-1}\mathbf{x}$, so
$$T\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = \frac17\begin{bmatrix} 18x_1 + x_2 \\ -107x_1 + 24x_2 \end{bmatrix}.$$

**d.** $T\left(\begin{bmatrix} 1 \\ 1 \end{bmatrix}\right) = \frac17(19, -83) = \left(\frac{19}{7}, -\frac{83}{7}\right)$.
