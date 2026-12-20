---
id: "alin-quiz-04-2019-q17"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 17
question_label: "17"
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
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 8)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $A_{n \times n}$ dapat didiagonalkan, maka $A$ mempunyai $n$ vektor eigen.

## Hint

The columns of a diagonalizing matrix are eigenvectors.

## Solution

If $A = P D P^{-1}$ with $P$ invertible and $D$ diagonal, then the $n$ columns of $P$ are linearly independent eigenvectors of $A$. So $A$ has $n$ linearly independent eigenvectors. Read literally as "exactly $n$ eigenvectors" the statement would be strange, since any nonzero scalar times an eigenvector is again an eigenvector. The intended and true claim is the existence of $n$ independent ones. The statement is true.