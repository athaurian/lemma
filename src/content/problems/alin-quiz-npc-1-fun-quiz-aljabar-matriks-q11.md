---
id: "alin-quiz-npc-1-fun-quiz-aljabar-matriks-q11"
course: "alin"
academic_year: "2020/2021"
term: "Even"
assessment_type: "quiz"
assessment_title: "Fun Quiz 1 Aljabar Matriks"
paper_slug: "alin-quiz-npc-1-fun-quiz-aljabar-matriks"
question_number: 11
question_label: "11"
language: "id"
topics:
  - "linear-systems"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/1. Fun Quiz Aljabar Matriks.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Slide deck exported from Google Slides. Each problem slide is followed by its official solution slide."
  - "Academic year and term are inferred from the date printed on the cover (07 Maret 2021), in the Even semester of 2020/2021. The paper does not print them explicitly."
---

## Problem

Jika A matriks persegi dan $\det(A) \neq 0$, maka SPL $A\mathbf{x} = \mathbf{b}$ dapat diperoleh dari $\mathbf{x} = A^{-1}\mathbf{b}$.

## Hint

A square matrix with nonzero determinant is invertible. Multiply both sides by $A^{-1}$.

## Solution

The statement is true. $\det(A) \neq 0$ implies that $A$ is invertible. Starting from
$$A\mathbf{x} = \mathbf{b},$$
multiply both sides on the left by $A^{-1}$:
$$A^{-1}A\mathbf{x} = A^{-1}\mathbf{b} \quad\Rightarrow\quad I\mathbf{x} = A^{-1}\mathbf{b} \quad\Rightarrow\quad \mathbf{x} = A^{-1}\mathbf{b}.$$
Checking the result, $A(A^{-1}\mathbf{b}) = \mathbf{b}$, so this $\mathbf{x}$ solves the system.

## Rubric Notes

Official answer (verbatim): "Jawaban : BENAR".
