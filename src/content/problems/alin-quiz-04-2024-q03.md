---
id: "alin-quiz-04-2024-q03"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 3
question_label: "3"
points: 1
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
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 4 (06 Desember 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 4 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

Setiap nilai eigen dari $A$ mempunyai multiplisitas geometri sama dengan multiplisitas aljabarnya, maka $A$ dapat didiagonalkan.

## Hint

A matrix is diagonalizable exactly when it has $n$ linearly independent eigenvectors. Compare $mg(\lambda)$ with $ma(\lambda)$.

## Solution

For every eigenvalue $\lambda$, the geometric multiplicity $mg(\lambda) = \dim E_\lambda$ satisfies $mg(\lambda) \le ma(\lambda)$. A matrix $A$ of order $n$ is diagonalizable if and only if it has $n$ linearly independent eigenvectors, which happens exactly when $mg(\lambda) = ma(\lambda)$ for every eigenvalue. Since that equality is given, $A$ is diagonalizable. True.

## Rubric Notes

The official answer key states: "The correct answer is 'True'." (1.00/1.00 marks).

