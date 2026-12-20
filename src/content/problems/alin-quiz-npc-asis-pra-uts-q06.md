---
id: "alin-quiz-npc-asis-pra-uts-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 6
question_label: "3"
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The problem slide prints the official answer."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
---

## Problem

Matriks nol (matriks yang entrinya nol semua) adalah matriks yang tidak dalam bentuk eselon baris tereduksi karena tidak mempunyai satu-utama.

## Hint

Check the four conditions for reduced row echelon form one by one against a matrix that has no nonzero entries at all.

## Solution

The conditions for reduced row echelon form are:

1. All zero rows are at the bottom.
2. The leading entry of each nonzero row is to the right of the leading entry of the row above it.
3. Each leading entry is $1$.
4. Every column with a leading $1$ has zeros above and below it.

The zero matrix has no nonzero rows, so no leading entry can violate conditions 2 to 4. Every row is a zero row, which makes condition 1 true. The zero matrix is in reduced row echelon form even though it has no leading $1$. Hence the statement is **SALAH**.

## Rubric Notes

Official answer (printed on the slide): SALAH.
