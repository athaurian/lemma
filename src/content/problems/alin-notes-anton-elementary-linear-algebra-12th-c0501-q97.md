---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q97.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 522)"
rubric_files: []
has_diagram: false
---

## Problem

This exercise illustrates a method for using a matrix transformation in $R^3$ to translate a point $(x, y)$ in $R^2$ to a point $(x + x_0, y + y_0)$.

(a) Let

$$v = \begin{bmatrix} x \\ y \\ 1 \end{bmatrix} \quad \text{and} \quad w = \begin{bmatrix} x + x_0 \\ y + y_0 \\ 1 \end{bmatrix}.$$

Find a $3 \times 3$ matrix $M$ for which $Mv = w$. The first top two entries in $w$ are the coordinates of the translated point.

(b) Use the result in part (a) to find a $3 \times 3$ matrix $M$ that translates the point $(2, 1)$ to the point $(3, 4)$.

## Hint

The last coordinate must stay equal to 1, so the third row of $M$ is $(0, 0, 1)$.

## Solution

(a) We need

$$\begin{bmatrix} m_{11} & m_{12} & m_{13} \\ m_{21} & m_{22} & m_{23} \\ m_{31} & m_{32} & m_{33} \end{bmatrix}\begin{bmatrix} x \\ y \\ 1 \end{bmatrix} = \begin{bmatrix} x + x_0 \\ y + y_0 \\ 1 \end{bmatrix}$$

for all $x, y$. Hence $m_{11} = 1$, $m_{12} = 0$, $m_{13} = x_0$, $m_{21} = 0$, $m_{22} = 1$, $m_{23} = y_0$, and the last row is $(0, 0, 1)$:

$$M = \begin{bmatrix} 1 & 0 & x_0 \\ 0 & 1 & y_0 \\ 0 & 0 & 1 \end{bmatrix}.$$

(b) Translating $(2, 1)$ to $(3, 4)$ requires $x_0 = 1$ and $y_0 = 3$:

$$M = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{bmatrix}.$$
