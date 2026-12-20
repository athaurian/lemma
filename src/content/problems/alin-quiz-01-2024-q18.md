---
id: "alin-quiz-01-2024-q18"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 18
question_label: "18"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "Setiap matriks diagonal adalah matriks segitiga"
  - key: "b"
    text: "Setiap matriks nol adalah matriks segitiga"
  - key: "c"
    text: "Setiap matriks simetris adalah matriks segitiga"
  - key: "d"
    text: "Untuk setiap $k$, $kA$ bukan matriks segitiga jika $A$ bukan segitiga"
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 14)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 14)"
has_diagram: false
has_illegible: false
---

## Problem

Pernyataan berikut yang benar adalah

## Hint

A diagonal matrix has zeros both above and below the diagonal.

## Solution

Option a is true: in a diagonal matrix every entry above and below the main diagonal is zero, so it is both upper triangular and lower triangular, hence triangular.

The others are false:

- b. Triangular matrices are square. A non-square zero matrix is not triangular.
- c. $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ is symmetric but not triangular.
- d. For $k = 0$, $kA = O$ is triangular even when $A$ is not.

The correct choice is a.

## Rubric Notes

Moodle review: Question 18, Correct (1.00/1.00). Accepted answer: Setiap matriks diagonal adalah matriks segitiga.
