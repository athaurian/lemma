---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q15"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 15
question_label: "15"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Setiap matriks simetris adalah matriks segitiga'
  - key: "b"
    text: 'Untuk setiap $k$, maka $kA$ bukan matriks segitiga jika $A$ bukan segitiga'
  - key: "c"
    text: 'Setiap matriks nol adalah matriks segitiga'
  - key: "d"
    text: 'Setiap matriks diagonal adalah matriks segitiga'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 30-31)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck labels two distinct quiz questions as NO 15. This is the first, a Moodle-style MCQ whose key slide says d. It is the same question as alin-quiz-01-2023-q02."
---

## Problem

[Soal Kuis Alin 2023]

Pernyataan berikut yang benar adalah

Select one:

a. Setiap matriks simetris adalah matriks segitiga

b. Untuk setiap $k$, maka $kA$ bukan matriks segitiga jika $A$ bukan segitiga

c. Setiap matriks nol adalah matriks segitiga

d. Setiap matriks diagonal adalah matriks segitiga

## Hint

Recall the definition of a triangular matrix: a square matrix with zeros on one side of the main diagonal. Which kind of matrix has zeros on both sides?

## Solution

**d. Setiap matriks diagonal adalah matriks segitiga.**

A diagonal matrix has every off-diagonal entry equal to zero, so it is both upper triangular and lower triangular. Hence d is true.

- a is false: $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ is symmetric but not triangular.
- b is false: for $k = 0$, $kA$ is the zero matrix, which is triangular even when $A$ is not.
- c is not guaranteed: a zero matrix need not be square (for example $0_{2 \times 3}$), and triangularity is defined only for square matrices.
