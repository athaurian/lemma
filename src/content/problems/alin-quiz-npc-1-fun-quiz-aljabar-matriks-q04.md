---
id: "alin-quiz-npc-1-fun-quiz-aljabar-matriks-q04"
course: "alin"
academic_year: "2020/2021"
term: "Even"
assessment_type: "quiz"
assessment_title: "Fun Quiz 1 Aljabar Matriks"
paper_slug: "alin-quiz-npc-1-fun-quiz-aljabar-matriks"
question_number: 4
question_label: "4"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "A"
    text: "A matriks diagonal"
  - key: "B"
    text: "A matriks identitas"
  - key: "C"
    text: "A matriks simetri"
  - key: "D"
    text: "A matriks non-singular (mempunyai inverse)"
correct_choice: "D"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/1. Fun Quiz Aljabar Matriks.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Slide deck exported from Google Slides. Each problem slide is followed by its official solution slide."
  - "Academic year and term are inferred from the date printed on the cover (07 Maret 2021), in the Even semester of 2020/2021. The paper does not print them explicitly."
---

## Problem

Bentuk eselon baris tereduksi dari matriks persegi A adalah matriks identitas, maka dapat disimpulkan...

A. A matriks diagonal

B. A matriks identitas

C. A matriks simetri

D. A matriks non-singular (mempunyai inverse)

## Hint

Row equivalence to the identity means the rows are independent. Which option states exactly that?

## Solution

If the reduced row echelon form of the square matrix $A$ is $I$, then $A$ is row equivalent to $I$. Each elementary row operation corresponds to left multiplication by an invertible elementary matrix, so $A$ is a product of invertible matrices, which means $A$ is invertible. Hence $A$ is non-singular, option D.

The other options are not forced. For example
$$A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$$
has RREF $I$, but $A$ is not diagonal, not the identity and not symmetric.

## Rubric Notes

Official answer (verbatim): "Jawaban : D".
