---
id: "alin-quiz-npc-1-fun-quiz-aljabar-matriks-q08"
course: "alin"
academic_year: "2020/2021"
term: "Even"
assessment_type: "quiz"
assessment_title: "Fun Quiz 1 Aljabar Matriks"
paper_slug: "alin-quiz-npc-1-fun-quiz-aljabar-matriks"
question_number: 8
question_label: "8"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/1. Fun Quiz Aljabar Matriks.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Slide deck exported from Google Slides. Each problem slide is followed by its official solution slide."
  - "Academic year and term are inferred from the date printed on the cover (07 Maret 2021), in the Even semester of 2020/2021. The paper does not print them explicitly."
---

## Problem

Setiap matriks elementer mempunyai inverse, dan inversenya matriks elementer.

## Hint

Undo one elementary row operation with another elementary row operation of the same kind.

## Solution

The statement is true. An elementary matrix $E$ is the identity after one elementary row operation. Each operation has an inverse operation of the same kind: swap the same two rows again, multiply by the reciprocal of the scalar, or add the negative of the scaled row. Applying that inverse operation to $I$ produces $E^{-1}$, so $E^{-1}$ is elementary as well.

For example, if $E$ multiplies row 2 by 7, then $E^{-1}$ multiplies row 2 by $\frac{1}{7}$, and both matrices are elementary.

## Rubric Notes

Official answer (verbatim): "Jawaban: Benar".
