---
id: "alin-quiz-04-2019-q27"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 27
question_label: "27"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 12)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $A$ dapat didiagonalkan, maka $A$ mempunyai inverse.

## Hint

Look for a diagonalizable matrix with determinant zero.

## Solution

The statement is **False**. The matrix

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$$

is diagonal, so it is diagonalizable, but $\det(A) = 0$, which means $A$ has no inverse. Diagonalizability and invertibility are independent properties.