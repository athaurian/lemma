---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q188"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 188
question_label: "8.4 Exercise 6"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q188.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 498 / book p. 484)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : \mathbb{R}^{3} \to \mathbb{R}^{3}$ be the linear operator defined by
$$T(x_1,x_2,x_3) = (x_1-x_2,\ x_2-x_1,\ x_1-x_3).$$
a. Find the matrix for the linear transformation $T$ with respect to the basis $B = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$, where
$$\mathbf{v}_1 = (1,0,1), \quad \mathbf{v}_2 = (0,1,1), \quad \mathbf{v}_3 = (1,1,0).$$
b. Verify that Formula (8) holds for every vector in $\mathbb{R}^{3}$.

c. Is $T$ one-to-one? If so, find the matrix of $T^{-1}$ with respect to the basis $B$.

## Hint

$[T]_B$ has columns $[T(\mathbf{v}_j)]_B$. For (c) compute the kernel: $x_1 = x_2 = x_3$ gives a nonzero vector in it.

## Solution

**a.** $T(\mathbf{v}_1) = (1,-1,0)$, $T(\mathbf{v}_2) = (-1,1,-1)$, $T(\mathbf{v}_3) = (0,0,1)$, and expressing these in $B$,
$$[T]_B = \begin{bmatrix} 1 & -\frac32 & \frac12 \\ -1 & \frac12 & \frac12 \\ 0 & \frac12 & -\frac12 \end{bmatrix}.$$

**b.** For $\mathbf{x} = (x_1,x_2,x_3)$, one checks that $[T]_B[\mathbf{x}]_B = [T(\mathbf{x})]_B$. Both sides equal the $B$-coordinates of $(x_1-x_2,\ x_2-x_1,\ x_1-x_3)$.

**c. No.** $T(x_1,x_2,x_3) = 0$ requires $x_1 = x_2$ and $x_1 = x_3$, so $\ker(T) = \operatorname{span}\{(1,1,1)\} \neq \{0\}$. Since $T$ is not one-to-one, $T^{-1}$ does not exist (indeed $\det[T]_B = 0$).
