---
id: "alin-quiz-npc-asis-pra-uts-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 12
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The problem slide prints the official answer."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
---

## Problem

Setiap hasil kali dua matriks elementer adalah elementer

## Hint

An elementary matrix realizes exactly one row operation. Build a product that performs two.

## Solution

An elementary matrix is the identity after exactly one elementary row operation. Take

$$E_1 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix} \quad (\text{swap } R_2, R_3), \qquad E_2 = \begin{bmatrix} 4 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} \quad (\text{scale } R_1 \text{ by } 4).$$

Both are elementary, but

$$E_1 E_2 = \begin{bmatrix} 4 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$$

both scales row 1 by 4 and swaps rows 2 and 3. It is not a swap matrix, not a diagonal scaling matrix, and not a row-addition matrix, so it is not elementary. Hence the statement is **SALAH**.

## Rubric Notes

Official answer (printed on the slide): SALAH.
