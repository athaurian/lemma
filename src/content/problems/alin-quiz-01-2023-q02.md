---
id: "alin-quiz-01-2023-q02"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 2
question_label: "2"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Setiap matriks simetris adalah matriks segitiga'
  - key: 'b'
    text: 'Untuk setiap $k$, maka $kA$ bukan matriks segitiga jika $A$ bukan segitiga'
  - key: 'c'
    text: 'Setiap matriks nol adalah matriks segitiga'
  - key: 'd'
    text: 'Setiap matriks diagonal adalah matriks segitiga'
correct_choice: 'd'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Pernyataan berikut yang benar adalah

a. Setiap matriks simetris adalah matriks segitiga

b. Untuk setiap $k$, maka $kA$ bukan matriks segitiga jika $A$ bukan segitiga

c. Setiap matriks nol adalah matriks segitiga

d. Setiap matriks diagonal adalah matriks segitiga

## Hint

Recall the definition of a triangular matrix: a square matrix with zeros on one side of the main diagonal. Which kind of matrix has zeros on both sides?

## Solution

A diagonal matrix has every off-diagonal entry equal to zero, so it is both upper triangular and lower triangular. Hence d is true.

- a is false: $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ is symmetric but not triangular.
- b is false: for $k = 0$, $kA$ is the zero matrix, which is triangular even when $A$ is not.
- c is not guaranteed: a zero matrix need not be square (for example $0_{2 \times 3}$), and triangularity is defined only for square matrices.

## Rubric Notes

Moodle review: Question 2, Incorrect, Mark 0.00 out of 1.00 (selected answer: Setiap matriks nol adalah matriks segitiga).

Official answer (verbatim): Setiap matriks diagonal adalah matriks segitiga.
