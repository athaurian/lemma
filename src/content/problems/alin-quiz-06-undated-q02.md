---
id: "alin-quiz-06-undated-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Kuis 6 Aljabar Linear Kelas D"
paper_slug: "alin-quiz-06-undated"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-06-undated-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Kuis 6 Kelas D.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Parts a and b carry separate printed weights (15 and 10), and points is null because no single weight is printed."
  - "The paper prints no academic year or term. Both are Unknown."
---

## Problem

2. Misalkan $T_1: \mathbb{R}^{2} \to \mathbb{R}^{2}$ adalah transformasi rotasi sebesar $90^{\circ}$ dan $T_2: \mathbb{R}^{2} \to \mathbb{R}^{2}$ adalah transformasi refleksi terhadap sumbu $x$.

a. [15 poin] Tentukan nilai eigen dan determinan dari $T_2 \circ T_1$.

b. [10 poin] Apakah $T_2 \circ T_1$ memiliki invers? Jelaskan.

## Hint

Write the standard matrices of $T_1$ and $T_2$, compose them in the order the notation requires, then read the eigenvalues from the characteristic polynomial and the determinant from the product matrix.

## Solution

With the usual counterclockwise convention, rotation by $90^{\circ}$ and reflection in the $x$-axis have standard matrices

$$[T_1] = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}, \qquad [T_2] = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}.$$

The composition $T_2 \circ T_1$ applies $T_1$ first, so its matrix is

$$A = [T_2 \circ T_1] = [T_2][T_1] = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}.$$

**a. Determinant and eigenvalues.**

$$\det A = (0)(0) - (-1)(-1) = -1,$$

in agreement with $\det(T_2 \circ T_1) = \det T_2 \cdot \det T_1 = (-1)(1) = -1$. The characteristic polynomial is

$$\det(A - \lambda I) = \begin{vmatrix} -\lambda & -1 \\ -1 & -\lambda \end{vmatrix} = \lambda^{2} - 1 = (\lambda - 1)(\lambda + 1),$$

so the eigenvalues are $\lambda_1 = 1$ and $\lambda_2 = -1$.

Geometrically $A$ is the reflection in the line $y = -x$: the eigenvector for $\lambda = 1$ is $(1,-1)$, which lies on that line, and the eigenvector for $\lambda = -1$ is $(1,1)$, which is perpendicular to it.

**b. Invertibility.** Yes, $T_2 \circ T_1$ has an inverse, because $\det A = -1 \neq 0$. In fact $A^{2} = I_2$, so the inverse is $A$ itself:

$$A^{-1} = \frac{1}{-1}\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix} = A.$$
