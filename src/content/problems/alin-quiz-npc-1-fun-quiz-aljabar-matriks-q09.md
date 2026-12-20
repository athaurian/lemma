---
id: "alin-quiz-npc-1-fun-quiz-aljabar-matriks-q09"
course: "alin"
academic_year: "2020/2021"
term: "Even"
assessment_type: "quiz"
assessment_title: "Fun Quiz 1 Aljabar Matriks"
paper_slug: "alin-quiz-npc-1-fun-quiz-aljabar-matriks"
question_number: 9
question_label: "9"
language: "id"
topics:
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/1. Fun Quiz Aljabar Matriks.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Slide deck exported from Google Slides. Each problem slide is followed by its official solution slide."
  - "Academic year and term are inferred from the date printed on the cover (07 Maret 2021), in the Even semester of 2020/2021. The paper does not print them explicitly."
---

## Problem

Jika kolom pertama matriks A adalah kolom nol, maka kolom pertama AB juga merupakan kolom nol

## Hint

The first column of $AB$ is $A$ times the first column of $B$. Write it out for $2 \times 2$ matrices.

## Solution

The statement is false. The first column of $AB$ equals $A$ times the first column of $B$. For
$$A = \begin{pmatrix} 0 & a \\ 0 & b \end{pmatrix}, \qquad B = \begin{pmatrix} c & d \\ e & f \end{pmatrix},$$
the first column of $A$ is zero, but
$$AB = \begin{pmatrix} 0 \cdot c + a \cdot e & 0 \cdot d + a \cdot f \\ 0 \cdot c + b \cdot e & 0 \cdot d + b \cdot f \end{pmatrix} = \begin{pmatrix} ae & af \\ be & bf \end{pmatrix},$$
whose first column $\begin{pmatrix} ae \\ be \end{pmatrix}$ is nonzero whenever $e \neq 0$ and $(a,b) \neq (0,0)$.

A concrete counterexample is $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ and $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$, for which $AB = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$.

## Rubric Notes

Official answer (verbatim): "Jawab: SALAH".
