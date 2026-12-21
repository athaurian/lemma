---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 45
question_label: "6 Supplementary Exercise 17"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q45.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 412 / book p. 398)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

17. Is there any value of $s$ for which $x_1 = 1$ and $x_2 = 2$ is the least squares solution of the following linear system?
$$\begin{aligned} x_1 - x_2 &= 1 \\ 2x_1 + 3x_2 &= 1 \\ 4x_1 + 5x_2 &= s \end{aligned}$$
Explain your reasoning.

## Hint

A vector $\mathbf{x}$ is a least squares solution of $A\mathbf{x} = \mathbf{b}$ exactly when $A^T(A\mathbf{x} - \mathbf{b}) = \mathbf{0}$. Substitute $\mathbf{x} = (1,2)$ and see whether one value of $s$ can satisfy both entries.

## Solution

For
$$A = \begin{bmatrix} 1 & -1 \\ 2 & 3 \\ 4 & 5 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 1 \\ 1 \\ s \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix},$$
we have $A\mathbf{x} = (-1, 8, 14)$ and the residual is
$$\mathbf{r} = A\mathbf{x} - \mathbf{b} = \begin{bmatrix} -2 \\ 7 \\ 14 - s \end{bmatrix}.$$
The least squares condition is $A^T\mathbf{r} = \mathbf{0}$:
$$A^T\mathbf{r} = \begin{bmatrix} -2 + 14 + 4(14 - s) \\ 2 + 21 + 5(14 - s) \end{bmatrix} = \begin{bmatrix} 68 - 4s \\ 93 - 5s \end{bmatrix}.$$
Both entries must vanish, which requires $s = 17$ and $s = \frac{93}{5}$ at the same time. Since these values differ, no value of $s$ makes $(1,2)$ the least squares solution.
