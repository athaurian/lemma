---
id: "alin-quiz-npc-asis-pra-uts-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 4
question_label: "1"
language: "id"
topics:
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The problem slide prints the official answer."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
  - "The statement is ambiguous: the key treats the whole augmented matrix as the identity, so the last row reads 0 = 1."
---

## Problem

Bentuk tereduksi matriks diperbesar dari suatu sistem persamaan linear berupa matriks identitas, maka sistem persamaan tersebut memiliki tidak konsisten

## Hint

Where does inconsistency show up in a reduced augmented matrix? Look at the last row and compare the number of columns with the number of unknowns.

## Solution

An augmented matrix for a system in $n$ unknowns has $n + 1$ columns. If it reduces to the identity, the matrix is square, so the system has $n + 1$ equations in $n$ unknowns, and the last row is

$$[0 \ 0 \ \dots \ 0 \mid 1].$$

That row encodes $0 = 1$, which has no solution, so the system is inconsistent. Hence the statement is **BENAR**, the printed key.

Read it as "the coefficient block reduces to the identity", that is $[A \mid b] \to [I \mid c]$, and the system would be consistent with the unique solution $x = c$. The key follows the first reading, where the identity includes the constant column.

## Rubric Notes

Official answer (printed on the slide): BENAR.
