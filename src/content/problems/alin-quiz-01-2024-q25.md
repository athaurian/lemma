---
id: "alin-quiz-01-2024-q25"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 25
question_label: "25"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Pengurangan matriks-matriks"
  - key: "b"
    text: "Semua jawaban lainnya benar"
  - key: "c"
    text: "Perkalian matriks-matriks"
  - key: "d"
    text: "Penjumlahan matriks-matriks"
correct_choice: "b"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 19)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 19)"
has_diagram: false
has_illegible: false
---

## Problem

Operasi berikut ini bersifat asosiatif

## Hint

Check each operation separately, especially subtraction.

## Solution

Matrix addition and matrix multiplication are associative:

$$(A + B) + C = A + (B + C), \qquad (AB)C = A(BC).$$

Matrix subtraction is not:

$$(A - B) - C = A - B - C, \qquad A - (B - C) = A - B + C.$$

So option a is not associative, and strictly speaking option b ("Semua jawaban lainnya benar") is not literally true either, even though it is the official key. Both c and d are associative.

## Rubric Notes

Moodle review: Question 25, Correct (1.00/1.00). Accepted answer: Semua jawaban lainnya benar.

[Verification Note: matrix subtraction is not associative. With $1 \times 1$ matrices $A = B = C = 1$, $(A - B) - C = -1$ while $A - (B - C) = 1$. Hence option a is not associative and the accepted answer is not literally correct, although matrix addition (d) and matrix multiplication (c) are both associative.]
