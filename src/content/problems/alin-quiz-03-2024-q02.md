---
id: "alin-quiz-03-2024-q02"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 2
question_label: "2"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Dimensi $\text{Row}(A)$'
  - key: 'b'
    text: 'Dimensi $\text{Coll}(A)$'
  - key: 'c'
    text: 'Banyaknya kolom-kolom tak nol pada $\text{EBT}(A)$'
  - key: 'd'
    text: 'Semua jawaban lainnya SALAH'
  - key: 'e'
    text: 'Banyaknya kolom-kolom $A$ yang bebas linear maksimal'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

$\text{Rank}(A)$ merupakan berikut ini, kecuali

a. Dimensi $\text{Row}(A)$

b. Dimensi $\text{Coll}(A)$

c. Banyaknya kolom-kolom tak nol pada $\text{EBT}(A)$

d. Semua jawaban lainnya SALAH

e. Banyaknya kolom-kolom $A$ yang bebas linear maksimal

## Hint

Rank is the number of pivots. Is every non-pivot column of a row echelon form necessarily a zero column?

## Solution

The rank of $A$ equals $\dim \text{Row}(A)$, equals $\dim \text{Coll}(A)$, and equals the largest number of linearly independent columns of $A$. So options a, b, and e are correct descriptions, and d ("all other answers are wrong") is false as well.

Option c is the exception. The number of nonzero columns of a row echelon form need not equal the rank. For example, $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ is already in row echelon form, has three nonzero columns, but rank $2$. Non-pivot columns can be nonzero.

## Rubric Notes

Official answer (verbatim): Banyaknya kolom-kolom tak nol pada $\text{EBT}(A)$.