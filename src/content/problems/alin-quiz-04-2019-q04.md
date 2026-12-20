---
id: "alin-quiz-04-2019-q04"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 4
question_label: "4"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Matriks nol berordo $n \times n$ merupakan matriks yang tidak mempunyai nilai eigen.

## Hint

Check whether the zero matrix sends any nonzero vector to a scalar times itself.

## Solution

Let $O$ be the $n \times n$ zero matrix. For every nonzero $\mathbf{x}$,

$$O\mathbf{x} = \mathbf{0} = 0 \cdot \mathbf{x},$$

so every nonzero vector is an eigenvector with eigenvalue $0$, and $E_0 = R^n$. Therefore the zero matrix does have an eigenvalue, namely $0$, and the statement is false.