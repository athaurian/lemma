---
id: "alin-quiz-04-2024-q21"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 21
question_label: "21"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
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

$A$ dan $A^{-1}$ mempunyai nilai eigen yang sama, maka nilai eigen tersebut adalah $1$ atau $-1$.

## Hint

If $\lambda$ is an eigenvalue of $A$, then $\lambda^{-1}$ is an eigenvalue of $A^{-1}$. Equate the two.

## Solution

Suppose $A$ is invertible with eigenvalue $\lambda \neq 0$. From $Au = \lambda u$ we get $A^{-1}u = \lambda^{-1}u$, so $\lambda^{-1}$ is an eigenvalue of $A^{-1}$. If $A$ and $A^{-1}$ have the same eigenvalues, then $\lambda = \lambda^{-1}$ for each such eigenvalue, giving $\lambda^2 = 1$ and $\lambda = \pm 1$. True.

## Rubric Notes

The official answer key states: "The correct answer is 'True'." (1.00/1.00 marks).
