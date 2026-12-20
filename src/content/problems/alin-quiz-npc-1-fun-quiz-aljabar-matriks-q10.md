---
id: "alin-quiz-npc-1-fun-quiz-aljabar-matriks-q10"
course: "alin"
academic_year: "2020/2021"
term: "Even"
assessment_type: "quiz"
assessment_title: "Fun Quiz 1 Aljabar Matriks"
paper_slug: "alin-quiz-npc-1-fun-quiz-aljabar-matriks"
question_number: 10
question_label: "10"
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/1. Fun Quiz Aljabar Matriks.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Slide deck exported from Google Slides. Each problem slide is followed by its official solution slide."
  - "Academic year and term are inferred from the date printed on the cover (07 Maret 2021), in the Even semester of 2020/2021. The paper does not print them explicitly."
---

## Problem

Jika A matriks persegi non-singular dan kelipatan skalar baris pertama A ditambahkan dengan baris kedua, maka matriks yang baru diperoleh juga non-singular.

## Hint

The described change is one elementary row operation. What does it do to the determinant?

## Solution

The statement is true. Adding $k$ times row 1 to row 2 is an elementary row operation, equivalent to left multiplication by an elementary matrix $E$ with $\det(E) = 1$. The new matrix is $EA$, and
$$\det(EA) = \det(E)\det(A) = \det(A) \neq 0,$$
because $A$ is non-singular. Hence $EA$ is non-singular as well.

## Rubric Notes

Official answer (verbatim): "Jawab: BENAR".
