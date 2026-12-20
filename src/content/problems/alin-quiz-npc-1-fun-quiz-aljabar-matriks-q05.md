---
id: "alin-quiz-npc-1-fun-quiz-aljabar-matriks-q05"
course: "alin"
academic_year: "2020/2021"
term: "Even"
assessment_type: "quiz"
assessment_title: "Fun Quiz 1 Aljabar Matriks"
paper_slug: "alin-quiz-npc-1-fun-quiz-aljabar-matriks"
question_number: 5
question_label: "5"
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "A"
    text: "Bentuk eselon baris tereduksi dari A adalah I."
  - key: "B"
    text: '$Ax = b$ konsisten dengan satu solusi untuk setiap $b$'
  - key: "C"
    text: '$Ax = 0$ mempunyai solusi trivial'
  - key: "D"
    text: "A dapat dinyatakan sebagai hasil kali matriks-matriks elementer."
correct_choice: "C"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/1. Fun Quiz Aljabar Matriks.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Slide deck exported from Google Slides. Each problem slide is followed by its official solution slide."
  - "Academic year and term are inferred from the date printed on the cover (07 Maret 2021), in the Even semester of 2020/2021. The paper does not print them explicitly."
  - "Option C is read literally: Ax = 0 mempunyai solusi trivial is true for every A. The slide's own equivalence list writes Ax = 0 mempunyai solusi trivial saja."
---

## Problem

Berikut ini pernyataan tentang matriks persegi A yang **TIDAK** ekuivalen dengan: A mempunyai inverse adalah...

A. Bentuk eselon baris tereduksi dari A adalah I.

B. $Ax = b$ konsisten dengan satu solusi untuk setiap $b$

C. $Ax = 0$ mempunyai solusi trivial

D. A dapat dinyatakan sebagai hasil kali matriks-matriks elementer.

## Hint

Compare each option with the standard equivalence list for invertibility. Pay attention to the exact wording of C.

## Solution

For a square matrix $A$, the following statements are equivalent: $A$ is invertible, RREF$(A) = I$ (option A), $Ax = b$ is consistent with exactly one solution for every $b$ (option B), and $A$ is a product of elementary matrices (option D).

Option C, read literally, says only that $Ax = 0$ has the trivial solution $x = 0$. That statement is true for every matrix $A$, invertible or not, so it does not characterize invertibility. The equivalent version would be "Ax = 0 mempunyai solusi trivial saja" (only the trivial solution). Hence the option that is not equivalent as written is C.

## Rubric Notes

Official answer (verbatim): "Jawaban : C".

The slide's equivalence list writes item 6 as "Ax = 0 mempunyai solusi trivial saja", with "saja". The option as printed on the question slide omits it.
