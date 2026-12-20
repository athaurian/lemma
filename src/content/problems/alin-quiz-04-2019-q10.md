---
id: "alin-quiz-04-2019-q10"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 10
question_label: "10"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

$A_{n \times n}$ mempunyai $n$ nilai eigen berbeda, maka $A$ dapat didiagonalkan.

## Hint

Eigenvectors belonging to distinct eigenvalues are linearly independent.

## Solution

The statement is **True**. A standard theorem says that eigenvectors corresponding to distinct eigenvalues are linearly independent. With $n$ distinct eigenvalues we get $n$ linearly independent eigenvectors, which form a basis of $R^n$. Writing them as the columns of $P$ gives $P^{-1} A P = D$ with $D$ diagonal, so $A$ is diagonalizable.