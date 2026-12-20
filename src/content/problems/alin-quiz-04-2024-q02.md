---
id: "alin-quiz-04-2024-q02"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 2
question_label: "2"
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

Diberikan matriks $A$ yang dapat didiagonalkan, maka $(A^5)^{-1}$ dapat didiagonalkan.

## Hint

Write $A = PDP^{-1}$ with $D$ diagonal, then take the fifth power and the inverse of the diagonal factor.

## Solution

If $A$ is diagonalizable then $A = PDP^{-1}$ with $D = \operatorname{diag}(\lambda_1,\dots,\lambda_n)$. Then $A^5 = PD^5P^{-1}$, and (assuming $A$ is invertible) $(A^5)^{-1} = P(D^5)^{-1}P^{-1} = P\operatorname{diag}(\lambda_1^{-5},\dots,\lambda_n^{-5})P^{-1}$. The middle factor is still diagonal, so $(A^5)^{-1}$ is diagonalizable. The statement is true as intended, with the implicit assumption that $A$ is invertible so that $(A^5)^{-1}$ exists.

## Rubric Notes

The official answer key states: "The correct answer is 'True'." (1.00/1.00 marks).

The discussion notes in the same rubric add: "Inversnya: $(A^5)^{-1} = (PD^5P^{-1})^{-1} = P(D^5)^{-1}P^{-1}$. Sedangkan $(D^5)^{-1}$ masih diagonal."
