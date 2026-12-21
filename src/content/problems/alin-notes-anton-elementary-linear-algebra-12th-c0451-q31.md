---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 31
question_label: "7.5 Exercise 31"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q31.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be the unitary matrix in Exercise 9, and verify that the conclusions in parts (b) and (c) of Theorem 7.5.3 hold for the vectors $\mathbf{x} = (1+i, 2-i)$ and $\mathbf{y} = (1, 1-i)$.

## Hint

Part (b) says $\|A\mathbf{x}\| = \|\mathbf{x}\|$ and part (c) says $A\mathbf{x} \cdot A\mathbf{y} = \mathbf{x} \cdot \mathbf{y}$. Compute both sides directly.

## Solution

Here $A = \begin{bmatrix} \frac35 & \frac45 i \\ -\frac45 & \frac35 i \end{bmatrix}$.

**(b)** $\|\mathbf{x}\|^{2} = |1+i|^{2} + |2-i|^{2} = 2+5 = 7$, and
$$A\mathbf{x} = \begin{bmatrix} \frac{7+11i}{5} \\ \frac{-1+2i}{5} \end{bmatrix}, \qquad \|A\mathbf{x}\|^{2} = \frac{49+121}{25} + \frac{1+4}{25} = \frac{175}{25} = 7.$$
So $\|A\mathbf{x}\| = \|\mathbf{x}\|$.

**(c)** $\mathbf{x} \cdot \mathbf{y} = (1-i)(1) + (2+i)(1-i) = 1-i + 3-i = 4-2i$, while
$$A\mathbf{y} = \begin{bmatrix} \frac{7+4i}{5} \\ \frac{-1+3i}{5} \end{bmatrix}, \qquad A\mathbf{x} \cdot A\mathbf{y} = \frac{(7-11i)(7+4i)}{25} + \frac{(-1-2i)(-1+3i)}{25} = \frac{93-49i+7-i}{25} = 4-2i.$$
So $A\mathbf{x} \cdot A\mathbf{y} = \mathbf{x} \cdot \mathbf{y}$.
