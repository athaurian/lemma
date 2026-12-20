---
id: "alin-quiz-npc-1-fun-quiz-aljabar-matriks-q06"
course: "alin"
academic_year: "2020/2021"
term: "Even"
assessment_type: "quiz"
assessment_title: "Fun Quiz 1 Aljabar Matriks"
paper_slug: "alin-quiz-npc-1-fun-quiz-aljabar-matriks"
question_number: 6
question_label: "6"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "mcq"
choices:
  - key: "A"
    text: '$A^2 + 2AB + B^2$'
  - key: "B"
    text: '$A^2 + B^2$'
  - key: "C"
    text: '$A^2 + AB + BA + B^2$'
  - key: "D"
    text: '$(A + B)(A - B) + 2AB$'
correct_choice: "C"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/1. Fun Quiz Aljabar Matriks.pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Slide deck exported from Google Slides. Each problem slide is followed by its official solution slide."
  - "Academic year and term are inferred from the date printed on the cover (07 Maret 2021), in the Even semester of 2020/2021. The paper does not print them explicitly."
---

## Problem

A dan B matriks berordo $n \times n$, maka $(A + B)^2$ adalah ...

A. $A^2 + 2AB + B^2$

B. $A^2 + B^2$

C. $A^2 + AB + BA + B^2$

D. $(A + B)(A - B) + 2AB$

## Hint

Write the square as a product of two equal factors and expand. Matrix multiplication does not commute.

## Solution

$$(A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2.$$

The terms $AB$ and $BA$ cannot be merged into $2AB$, because $AB \neq BA$ in general. For example, with
$$A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix},$$
we get $AB = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ while $BA = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$.

Option D expands to $A^2 + AB + BA - B^2$, which is different. Hence the answer is C.

## Rubric Notes

Official answer (verbatim): "Jawaban : C".
