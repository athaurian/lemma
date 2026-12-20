---
id: "alin-quiz-npc-1-fun-quiz-aljabar-matriks-q01"
course: "alin"
academic_year: "2020/2021"
term: "Even"
assessment_type: "quiz"
assessment_title: "Fun Quiz 1 Aljabar Matriks"
paper_slug: "alin-quiz-npc-1-fun-quiz-aljabar-matriks"
question_number: 1
question_label: "1"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "A"
    text: "Berbentuk eselon baris"
  - key: "B"
    text: "Berbentuk eselon baris tereduksi"
  - key: "C"
    text: "Simetris"
  - key: "D"
    text: "Elementer"
correct_choice: "D"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/1. Fun Quiz Aljabar Matriks.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Slide deck exported from Google Slides. Each problem slide is followed by its official solution slide."
  - "Academic year and term are inferred from the date printed on the cover (07 Maret 2021), in the Even semester of 2020/2021. The paper does not print them explicitly."
---

## Problem

Berikut ini sifat matriks nol berordo $3 \times 3$, kecuali...

A. Berbentuk eselon baris

B. Berbentuk eselon baris tereduksi

C. Simetris

D. Elementer

## Hint

Check each of the four properties against the $3 \times 3$ zero matrix. Which property fails for every matrix with determinant zero?

## Solution

Let $Z = 0_{3 \times 3}$.

- Row echelon form: the echelon conditions are satisfied vacuously, because $Z$ has no nonzero rows. $Z$ is also in reduced row echelon form, since no pivots need normalizing or clearing.
- Symmetric: $Z^{T} = Z$ trivially.
- Elementary: an elementary matrix is obtained from $I$ by exactly one elementary row operation, and every elementary row operation is reversible, which means an elementary matrix is always invertible. However, $\det(Z) = 0$, which means $Z$ has no inverse.

The property that fails is being an elementary matrix, so the exception is D.

## Rubric Notes

Official answer: D (option D is highlighted on the slide).
