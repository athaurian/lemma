---
id: "alin-quiz-04-2019-q24"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 24
question_label: "24"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 11)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $A$ dapat didiagonalkan, maka matriks yang mendiagonalkan dan hasil diagonalisasi masing-masing tunggal.

## Hint

Both factors in $A = P D P^{-1}$ have freedom.

## Solution

The statement is **False**. Neither factor is unique. The diagonal entries of $D$ can be permuted, and every eigenvector column of $P$ can be multiplied by any nonzero scalar. For

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$$

we have $A = I D I^{-1}$ with $D = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$, but also $A = (2I) D (2I)^{-1}$ with the same $D$, and $A = P D' P^{-1}$ with $P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ and $D' = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$.