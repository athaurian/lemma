---
id: "alin-quiz-04-2019-q29"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 29
question_label: "29"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 13)"
rubric_files: []
has_diagram: false
---

## Problem

$A_{n \times n}$ dapat didiagonalkan, maka $A$ mempunyai $n$ nilai eigen berbeda.

## Hint

Count the eigenvalues of the identity matrix.

## Solution

The statement is **False**. The identity matrix $I_n$ is diagonal, so it is diagonalizable, but its only eigenvalue is $1$, with algebraic multiplicity $n$. Diagonalizability does not require distinct eigenvalues.