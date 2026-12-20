---
id: "alin-quiz-04-2024-q05"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 5
question_label: "5"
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

Diketahui matriks $A$ mempunyai persamaan karakteristik $\lambda^2(\lambda+2)^3(\lambda-1)^4 = 0$. Jika multiplisitas geometri untuk nilai eigen $-2$ adalah $2$, maka $A$ tidak dapat didiagonalkan.

## Hint

Read the algebraic multiplicity of $\lambda = -2$ off the characteristic polynomial and compare it with the given geometric multiplicity.

## Solution

From the characteristic polynomial $\lambda^2(\lambda+2)^3(\lambda-1)^4$, the algebraic multiplicity of $\lambda = -2$ is $3$. Its geometric multiplicity is given as $2$, and $2 < 3$, so the matrix has fewer independent eigenvectors than its order requires. Hence $A$ cannot be diagonalized. True.

## Rubric Notes

The official answer key states: "The correct answer is 'True'." (1.00/1.00 marks).

