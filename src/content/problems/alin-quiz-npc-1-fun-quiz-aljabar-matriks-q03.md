---
id: "alin-quiz-npc-1-fun-quiz-aljabar-matriks-q03"
course: "alin"
academic_year: "2020/2021"
term: "Even"
assessment_type: "quiz"
assessment_title: "Fun Quiz 1 Aljabar Matriks"
paper_slug: "alin-quiz-npc-1-fun-quiz-aljabar-matriks"
question_number: 3
question_label: "3"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "mcq"
choices:
  - key: "A"
    text: '$A^{-1}$'
  - key: "B"
    text: '$AB$'
  - key: "C"
    text: '$A^{-1}B^{-1}$'
  - key: "D"
    text: "Semua jawaban benar."
correct_choice: "D"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/1. Fun Quiz Aljabar Matriks.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Slide deck exported from Google Slides. Each problem slide is followed by its official solution slide."
  - "Academic year and term are inferred from the date printed on the cover (07 Maret 2021), in the Even semester of 2020/2021. The paper does not print them explicitly."
---

## Problem

Diketahui bahwa A dan B berordo $n \times n$ dan mempunyai inverse, maka dapat disimpulkan matriks berikut ini mempunyai inverse

A. $A^{-1}$

B. $AB$

C. $A^{-1}B^{-1}$

D. Semua jawaban benar.

## Hint

For each candidate, name its inverse explicitly.

## Solution

Since $A$ and $B$ are invertible $n \times n$ matrices:

- $A^{-1}$ is invertible with inverse $A$.
- $AB$ is invertible with inverse $B^{-1}A^{-1}$, because $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I$.
- $A^{-1}B^{-1}$ is invertible with inverse $BA$.

Every option is correct, so the answer is D.

## Rubric Notes

Official answer (verbatim): "Jawaban : D".
