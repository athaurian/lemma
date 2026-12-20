---
id: "alin-quiz-npc-1-fun-quiz-aljabar-matriks-q12"
course: "alin"
academic_year: "2020/2021"
term: "Even"
assessment_type: "quiz"
assessment_title: "Fun Quiz 1 Aljabar Matriks"
paper_slug: "alin-quiz-npc-1-fun-quiz-aljabar-matriks"
question_number: 12
question_label: "12"
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/1. Fun Quiz Aljabar Matriks.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Slide deck exported from Google Slides. Each problem slide is followed by its official solution slide."
  - "Academic year and term are inferred from the date printed on the cover (07 Maret 2021), in the Even semester of 2020/2021. The paper does not print them explicitly."
---

## Problem

A matriks diagonal dengan $\operatorname{trace}(A) = 5$, maka dipastikan A mempunyai inverse

## Hint

The trace is the sum of the diagonal entries. Can a diagonal matrix have trace 5 and a zero on the diagonal?

## Solution

The statement is false. The trace is the sum of the diagonal entries, and a zero entry on the diagonal makes the matrix singular, because the determinant of a diagonal matrix is the product of its diagonal entries.

For example
$$A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 4 \end{pmatrix}$$
is diagonal with $\operatorname{trace}(A) = 1 + 0 + 4 = 5$, but $\det(A) = 0$, so $A$ has no inverse.

## Rubric Notes

Official answer (verbatim): "Jawaban : Salah".

The slide recalls Definition 2.3: "Trace dari matriks adalah jumlah elemen-elemen diagonal utama."
