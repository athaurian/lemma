---
id: "alin-quiz-04-2024-q16"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 16
question_label: "16"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Multiplisitas geometri dari setiap nilai eigen $A$ adalah $1$"
  - key: "b"
    text: "$A$ memiliki tiga vektor eigen bebas linier maksimal"
  - key: "c"
    text: "$A^{-1}$ pasti ada dan dapat didiagonalkan"
  - key: "d"
    text: "$A$ memiliki tiga vektor eigen yang berbeda"
correct_choice: "b"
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

Jika diketahui $A_{3\times3}$ dapat didiagonalkan, maka pernyataan yang pasti benar adalah...

## Hint

Diagonalizable $3\times3$ means there is an eigenbasis of $\mathbb{R}^3$. How many vectors does that basis have?

## Solution

A $3\times3$ matrix is diagonalizable exactly when it has $3$ linearly independent eigenvectors, which is the maximum possible in $\mathbb{R}^3$. Choice (a) fails for $A = I$ (geometric multiplicity $3$), (c) fails for the singular diagonal matrix $\operatorname{diag}(0,1,2)$, and (d) fails again for $A = I$. Only (b) is guaranteed.

## Rubric Notes

The official answer key states: "The correct answer is: $A$ memiliki tiga vektor eigen bebas linier maksimal." (1.00/1.00 marks).
