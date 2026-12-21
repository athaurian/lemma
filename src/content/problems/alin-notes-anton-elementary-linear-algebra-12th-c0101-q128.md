---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.11 (Leontief Input-Output Models)"
paper_slug: "alin-anton-12e-es111"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q128.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 129)"
rubric_files: []
has_diagram: false
---

## Problem

Consider an open economy with consumption matrix
$$C = \begin{bmatrix} \frac{1}{2} & \frac{1}{4} & \frac{1}{4} \\ \frac{1}{2} & \frac{1}{8} & \frac{1}{4} \\ \frac{1}{2} & \frac{1}{4} & \frac{1}{8} \end{bmatrix}.$$
If the open sector demands the same dollar value from each product-producing sector, which such sector must produce the greatest dollar value to meet the demand?

## Hint

Let $\mathbf{d} = \begin{bmatrix} t \\ t \\ t \end{bmatrix}$ and solve $(I - C)\mathbf{x} = \mathbf{d}$.

## Solution

Let $\mathbf{d} = \begin{bmatrix} t \\ t \\ t \end{bmatrix}$ with $t > 0$. Since
$$I - C = \begin{bmatrix} \frac{1}{2} & -\frac{1}{4} & -\frac{1}{4} \\ -\frac{1}{2} & \frac{7}{8} & -\frac{1}{4} \\ -\frac{1}{2} & -\frac{1}{4} & \frac{7}{8} \end{bmatrix}, \qquad \det(I - C) = \frac{9}{128},$$
$I - C$ is invertible and
$$(I - C)^{-1} = \begin{bmatrix} 10 & 4 & 4 \\ 8 & \frac{40}{9} & \frac{32}{9} \\ 8 & \frac{32}{9} & \frac{40}{9} \end{bmatrix}.$$
Therefore
$$\mathbf{x} = (I - C)^{-1}\begin{bmatrix} t \\ t \\ t \end{bmatrix} = \begin{bmatrix} 18t \\ 16t \\ 16t \end{bmatrix}.$$
The first sector must produce the greatest dollar value, $18t$ against $16t$ for each of the other two sectors.
