---
id: "alin-quiz-04-2024-q28"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 28
question_label: "28"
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
correct_choice: "False"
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

$A$ berordo $n\times n$ dan mempunyai $(n-3)$ nilai eigen berbeda, maka $A$ tidak dapat didiagonalkan.

## Hint

Distinct eigenvalues guarantee independent eigenvectors. Can a matrix with repeated eigenvalues still be diagonalizable?

## Solution

The claim fails. Take $n = 4$ and $A = I_4$. It has exactly $1 = n-3$ distinct eigenvalue and is diagonalizable (it is already diagonal). Repeated eigenvalues do not prevent diagonalization as long as each geometric multiplicity matches its algebraic multiplicity. False.

## Rubric Notes

The official answer key states: "The correct answer is 'False'." (1.00/1.00 marks).
