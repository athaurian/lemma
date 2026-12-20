---
id: "alin-quiz-04-2019-q07"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 7
question_label: "7"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Setiap matriks simetri dapat didiagonalkan secara ortogonal.

## Hint

Use the spectral theorem for real symmetric matrices.

## Solution

Let $A$ be a real symmetric matrix, so $A^T = A$. Its eigenvalues are real, and eigenvectors belonging to distinct eigenvalues are orthogonal. Choosing an orthonormal basis inside each eigenspace gives an orthonormal basis of $R^n$ consisting of eigenvectors. With $Q$ orthogonal and $D$ diagonal this means $A = Q D Q^T$, that is, $A$ is orthogonally diagonalizable. The statement is true.