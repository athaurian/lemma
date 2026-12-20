---
id: "alin-quiz-npc-asis-pra-uts-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 7
question_label: "4"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The problem slide prints the official answer."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
---

## Problem

$A$ adalah matriks persegi dan $A^{T}$ memiliki invers, maka $(A^{T})^{-1} = (A^{-1})^{T}$

## Hint

Multiply $A^{T}$ by $(A^{-1})^{T}$ and use the identity $(XY)^{T} = Y^{T}X^{T}$.

## Solution

Both candidate products with $A^{T}$ give the identity:

$$(A^{-1})^{T} A^{T} = (A A^{-1})^{T} = I^{T} = I, \qquad A^{T} (A^{-1})^{T} = (A^{-1} A)^{T} = I^{T} = I.$$

Since the inverse is unique, $(A^{T})^{-1} = (A^{-1})^{T}$. Equivalently, $A^{T}$ is invertible exactly because $\det(A^{T}) = \det(A) \neq 0$, and the displayed products identify its inverse. The slide checks the formula on a general $2 \times 2$ matrix. Hence the statement is **BENAR**.

## Rubric Notes

Official answer (printed on the slide): BENAR.
