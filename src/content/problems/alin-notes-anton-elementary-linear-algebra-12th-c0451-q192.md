---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q192"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 192
question_label: "8.4 Exercise 10"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q192.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 499 / book p. 485)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A = \begin{bmatrix} 3 & -2 & 1 & 0 \\ 1 & 6 & 2 & 1 \\ -3 & 0 & 7 & 1 \end{bmatrix}$ be the matrix for $T : \mathbb{R}^{4} \to \mathbb{R}^{3}$ relative to the bases $B = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\}$ and $B' = \{\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3\}$, where
$$\mathbf{v}_1 = (0,1,1,1), \ \mathbf{v}_2 = (2,1,-1,-1), \ \mathbf{v}_3 = (1,4,-1,2), \ \mathbf{v}_4 = (6,9,4,2),$$
$$\mathbf{w}_1 = (-7,8,8), \ \mathbf{w}_2 = (-6,8,1), \ \mathbf{w}_3 = (0,9,1).$$
a. Find $[T(\mathbf{v}_1)]_{B'}, \ldots, [T(\mathbf{v}_4)]_{B'}$.

b. Find $T(\mathbf{v}_1), \ldots, T(\mathbf{v}_4)$.

c. Find a formula for $T\left(\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix}\right)$.

d. Use the formula obtained in (c) to compute $T\left(\begin{bmatrix} 2 \\ 0 \\ 0 \\ 0 \end{bmatrix}\right)$.

## Hint

The columns of $A$ are the $B'$-coordinates of $T(\mathbf{v}_j)$, and $T(\mathbf{x}) = [\mathbf{w}_1\ \mathbf{w}_2\ \mathbf{w}_3]\,A\,[\mathbf{x}]_B$.

## Solution

**a.** These are the columns of $A$:
$$(3,1,-3), \quad (-2,6,0), \quad (1,2,7), \quad (0,1,1).$$

**b.** Multiplying by $W = [\mathbf{w}_1\ \mathbf{w}_2\ \mathbf{w}_3]$:
$$T(\mathbf{v}_1) = (-27,5,22), \quad T(\mathbf{v}_2) = (-22,32,-10), \quad T(\mathbf{v}_3) = (-19,87,17), \quad T(\mathbf{v}_4) = (-6,17,2).$$

**c.** With $V = [\mathbf{v}_1\ \mathbf{v}_2\ \mathbf{v}_3\ \mathbf{v}_4]$, $T(\mathbf{x}) = WAV^{-1}\mathbf{x}$, which gives
$$T\left(\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix}\right) = \begin{bmatrix} \frac{-1653x_1 + 1408x_2 + 271x_3 - 1949x_4}{10} \\[2pt] \frac{115x_1 - 78x_2 - 65x_3 + 153x_4}{2} \\[2pt] 66x_1 - 60x_2 - 9x_3 + 91x_4 \end{bmatrix}.$$

**d.** $T(2,0,0,0) = \left(-\frac{1653}{5},\ 115,\ 132\right)$.
