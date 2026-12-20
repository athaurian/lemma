---
id: "alin-quiz-03-2024-q08"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 8
question_label: "8"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\text{Rank}(A) = \text{Rank}(B)$'
  - key: 'b'
    text: 'Basis $\text{Coll}(A)$ = Basis $\text{Coll}(B)$'
  - key: 'c'
    text: 'Semua jawaban lainnya SALAH'
  - key: 'd'
    text: 'Basis $\text{Null}(A)$ = Basis $\text{Null}(B)$'
  - key: 'e'
    text: 'Basis $\text{Row}(A)$ = Basis $\text{Row}(B)$'
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

Diketahui bahwa $A$ dan $B$ ekuivalen baris, maka pernyataan berikut ini yang SALAH adalah

a. $\text{Rank}(A) = \text{Rank}(B)$

b. Basis $\text{Coll}(A)$ = Basis $\text{Coll}(B)$

c. Semua jawaban lainnya SALAH

d. Basis $\text{Null}(A)$ = Basis $\text{Null}(B)$

e. Basis $\text{Row}(A)$ = Basis $\text{Row}(B)$

## Hint

Elementary row operations keep the row space and the null space, but they mix the columns.

## Solution

Row equivalent matrices share the same row space and the same null space, since elementary row operations replace rows by linear combinations of rows. Hence d and e are true, and the rank is also preserved, so a is true. Option c is false because the other statements hold.

The column space is not preserved. For example $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ and $B = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ are row equivalent, but $\text{Coll}(A)$ is the $x$-axis while $\text{Coll}(B)$ is the $y$-axis. So b is the false statement.

## Rubric Notes

Official answer (verbatim): Basis $\text{Coll}(A)$ = Basis $\text{Coll}(B)$.