---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 123
question_label: "5.2 Exercise 17"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q123.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 17–18, use the method of Example 6 to compute the matrix $A^{10}$.

$$A = \begin{bmatrix} 0 & 3 \\ 2 & -1 \end{bmatrix}$$

## Hint

Diagonalize $A = PDP^{-1}$ first, then use $A^{10} = PD^{10}P^{-1}$.

## Solution

The characteristic polynomial is

$$\det(A - \lambda I) = \begin{vmatrix} -\lambda & 3 \\ 2 & -1 - \lambda \end{vmatrix} = \lambda^2 + \lambda - 6 = (\lambda + 3)(\lambda - 2),$$

so the eigenvalues are $\lambda_1 = -3$ and $\lambda_2 = 2$.

For $\lambda_1 = -3$:

$$(A + 3I)\mathbf{x} = \begin{bmatrix} 3 & 3 \\ 2 & 2 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies x_1 + x_2 = 0 \implies \mathbf{x}_1 = \begin{bmatrix} -1 \\ 1 \end{bmatrix}.$$

For $\lambda_2 = 2$:

$$(A - 2I)\mathbf{x} = \begin{bmatrix} -2 & 3 \\ 2 & -3 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies 2x_1 - 3x_2 = 0 \implies \mathbf{x}_2 = \begin{bmatrix} 3 \\ 2 \end{bmatrix}.$$

With

$$P = \begin{bmatrix} -1 & 3 \\ 1 & 2 \end{bmatrix}, \qquad D = \begin{bmatrix} -3 & 0 \\ 0 & 2 \end{bmatrix}, \qquad P^{-1} = \begin{bmatrix} -\tfrac{2}{5} & \tfrac{3}{5} \\ \tfrac{1}{5} & \tfrac{1}{5} \end{bmatrix},$$

we have $A = PDP^{-1}$, so

$$A^{10} = PD^{10}P^{-1} = \begin{bmatrix} -1 & 3 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} 3^{10} & 0 \\ 0 & 2^{10} \end{bmatrix}\begin{bmatrix} -\tfrac{2}{5} & \tfrac{3}{5} \\ \tfrac{1}{5} & \tfrac{1}{5} \end{bmatrix}.$$

Since $(-3)^{10} = 3^{10} = 59049$ and $2^{10} = 1024$,

$$A^{10} = \begin{bmatrix} -1 & 3 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} 59049 & 0 \\ 0 & 1024 \end{bmatrix}\begin{bmatrix} -\tfrac{2}{5} & \tfrac{3}{5} \\ \tfrac{1}{5} & \tfrac{1}{5} \end{bmatrix} = \begin{bmatrix} 24234 & -34815 \\ -23210 & 35839 \end{bmatrix}.$$
