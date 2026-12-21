---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q42.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 7-8, find the standard matrix for a single operator that performs the stated succession of operations.

(a) Reflects about the $y$-axis, then expands by a factor of 5 in the $x$-direction, and then reflects about $y = x$.

(b) Rotates through $30^\circ$ about the origin, then shears by a factor of $-2$ in the $y$-direction, and then expands by a factor of 3 in the $y$-direction.

## Hint

Multiply the matrices in the order opposite to the order in which the operations are performed.

## Solution

(a) The three matrices are $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ (reflect $y$-axis), $\begin{bmatrix} 5 & 0 \\ 0 & 1 \end{bmatrix}$ (expand $x$), and $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ (reflect about $y = x$). Thus

$$\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 5 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} -5 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -5 & 0 \end{bmatrix}.$$

(b) The rotation matrix is $\begin{bmatrix} \frac{\sqrt{3}}{2} & -\frac{1}{2} \\ \frac{1}{2} & \frac{\sqrt{3}}{2} \end{bmatrix}$, the shear is $\begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}$, and the expansion is $\begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$. Thus

$$\begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}\begin{bmatrix} \frac{\sqrt{3}}{2} & -\frac{1}{2} \\ \frac{1}{2} & \frac{\sqrt{3}}{2} \end{bmatrix} = \begin{bmatrix} \frac{\sqrt{3}}{2} & -\frac{1}{2} \\ \frac{3}{2} - 3\sqrt{3} & \frac{3\sqrt{3}}{2} + 3 \end{bmatrix}.$$
