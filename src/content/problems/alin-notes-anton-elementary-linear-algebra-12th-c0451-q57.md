---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 57
question_label: "Supplementary Exercise 8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q57.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find an orthogonal change of variable that eliminates the cross product terms in each quadratic form, and express the quadratic form in terms of the new variables.

a. $-3x_1^{2} + 5x_2^{2} + 2x_1x_2$

b. $-5x_1^{2} + x_2^{2} - x_3^{2} + 6x_1x_3 + 4x_1x_2$

## Hint

Diagonalize the symmetric matrix of each form with an orthogonal matrix $P$, then set $\mathbf{x} = P\mathbf{y}$.

## Solution

**a.** The matrix is $A = \begin{bmatrix} -3 & 1 \\ 1 & 5 \end{bmatrix}$, with characteristic polynomial $\lambda^{2} - 2\lambda - 16$ and eigenvalues $\lambda = 1 \pm \sqrt{17}$. Unit eigenvectors are
$$\mathbf{v}_1 = \frac{1}{\sqrt{34+8\sqrt{17}}}\begin{bmatrix} -4-\sqrt{17} \\ 1 \end{bmatrix} \ (\lambda = 1-\sqrt{17}), \qquad \mathbf{v}_2 = \frac{1}{\sqrt{34-8\sqrt{17}}}\begin{bmatrix} -4+\sqrt{17} \\ 1 \end{bmatrix} \ (\lambda = 1+\sqrt{17}).$$
With $\mathbf{x} = P\mathbf{y}$ and $P = [\mathbf{v}_1 \mid \mathbf{v}_2]$,
$$-3x_1^{2} + 5x_2^{2} + 2x_1x_2 = (1-\sqrt{17})\,y_1^{2} + (1+\sqrt{17})\,y_2^{2}.$$

**b.** The matrix is $A = \begin{bmatrix} -5 & 2 & 3 \\ 2 & 1 & 0 \\ 3 & 0 & -1 \end{bmatrix}$, with eigenvalues $-7$, $0$, and $2$ (characteristic polynomial $\lambda^{3} + 5\lambda^{2} - 14\lambda = \lambda(\lambda-2)(\lambda+7)$). Orthonormal eigenvectors are
$$\frac{1}{\sqrt{21}}\begin{bmatrix} 4 \\ -1 \\ -2 \end{bmatrix}, \quad \frac{1}{\sqrt{14}}\begin{bmatrix} 1 \\ -2 \\ 3 \end{bmatrix}, \quad \frac{1}{\sqrt{6}}\begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix},$$
for $\lambda = -7, 0, 2$ respectively. With $\mathbf{x} = P\mathbf{y}$ and these as the columns of $P$,
$$-5x_1^{2} + x_2^{2} - x_3^{2} + 6x_1x_3 + 4x_1x_2 = -7y_1^{2} + 2y_3^{2}.$$
