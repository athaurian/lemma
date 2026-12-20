---
id: "alin-quiz-01-2024-q35"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 35
question_label: "35"
points: 1
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Terdapat baris yang entrinya hasil perkalian kolom lain dengan skalar"
  - key: "b"
    text: "Terdapat kolom yang entrinya hasil perkalian kolom lain dengan skalar"
  - key: "c"
    text: "Semua kolomnya 0"
  - key: "d"
    text: "Semua barisnya 0"
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 28)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 28)"
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini adalah karakteristik matriks persegi yang tidak memiliki inverse, kecuali...

## Hint

Which condition really forces the columns to be linearly dependent?

## Solution

Options b, c and d all imply singularity:

- b. If one column is a scalar multiple of another, the columns are linearly dependent.
- c. and d. Zero columns or zero rows also force dependence.

Option a does not: a row being a scalar multiple of some column says nothing about dependence between the rows or between the columns. For example

$$A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$$

has its first row equal to its first column, yet $\det A = -3 \neq 0$ and $A$ is invertible. Hence a is the exception.

## Rubric Notes

Moodle review: Question 35, Correct (1.00/1.00). Accepted answer: Terdapat baris yang entrinya hasil perkalian kolom lain dengan skalar.
