---
id: "alin-quiz-npc-asis-pra-uts-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 8
question_label: "5"
language: "id"
topics:
  - "vector-spaces"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The problem slide prints the official answer."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
---

## Problem

Himpunan semua matriks berordo $2 \times 2$ yang tidak mempunyai inverse merupakan subruang dari $M_{2 \times 2}$

## Hint

A subspace must be closed under addition. Try to add two singular matrices whose sum is invertible.

## Solution

Let $W$ be the set of singular $2 \times 2$ matrices. It contains the zero matrix, so it is not empty, but it fails closure under addition. Take

$$u = \begin{bmatrix} 0 & 0 \\ 1 & 3 \end{bmatrix}, \qquad v = \begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}.$$

Both are singular, since $\det(u) = \det(v) = 0$, yet

$$u + v = \begin{bmatrix} 1 & 2 \\ 1 & 3 \end{bmatrix}$$

has $\det(u + v) = 1$, so $u + v \notin W$. Hence $W$ is not a subspace, and the statement is **SALAH**.

## Rubric Notes

Official answer (printed on the slide): SALAH.
