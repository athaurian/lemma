---
id: "alin-quiz-04-2019-q22"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 22
question_label: "22"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 10)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $A$ mempunyai kolom atau baris nol, maka $A$ mempunyai nilai eigen $0$.

## Hint

Expand the determinant along the zero row or column.

## Solution

The statement is **True**. A zero row or zero column makes $\det(A) = 0$, because the determinant expands along it. The determinant is the product of the eigenvalues, which forces $0$ to be an eigenvalue. Directly, a zero column $j$ means $A\mathbf{e}_j = \mathbf{0}$, so $\mathbf{e}_j$ is an eigenvector with eigenvalue $0$.