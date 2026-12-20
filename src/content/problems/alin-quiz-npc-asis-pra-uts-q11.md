---
id: "alin-quiz-npc-asis-pra-uts-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 11
question_label: "8"
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The problem slide prints the official answer."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
---

## Problem

Jika $A$ matriks persegi dan $A\mathbf{x} = \mathbf{0}$ mempunyai solusi trivial saja, maka demikian juga $A^{T}\mathbf{x} = \mathbf{0}$

## Hint

Link the trivial-solution condition to invertibility, then compare the determinants of $A$ and $A^{T}$.

## Solution

For a square matrix $A$, the homogeneous system $A\mathbf{x} = \mathbf{0}$ has only the trivial solution exactly when $A$ is invertible, equivalently when $\det(A) \neq 0$.

Since $\det(A^{T}) = \det(A) \neq 0$, the matrix $A^{T}$ is invertible as well, so $A^{T}\mathbf{x} = \mathbf{0}$ also has only the trivial solution. Hence the statement is **BENAR**.

## Rubric Notes

Official answer (printed on the slide): BENAR.
