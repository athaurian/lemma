---
id: "alin-quiz-03-2024-q22"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 22
question_label: "22"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\text{Rank}(A) = 2$ dan $\text{nulitas}(A) = 2$'
  - key: 'b'
    text: '$\text{Rank}(A) = 0$ dan $\text{nulitas}(A) = 3$'
  - key: 'c'
    text: '$\text{Rank}(A) = 3$ dan $\text{nulitas}(A) = 1$'
  - key: 'd'
    text: '$\text{Rank}(A) = 1$ dan $\text{nulitas}(A) = 3$'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

Diberikan matriks $A$ sebagai berikut.

$$A = \begin{pmatrix} 1 & 2 & 1 & 2 \\ 0 & 2 & 0 & 4 \\ 0 & 0 & 0 & 1 \end{pmatrix}$$

Maka pernyataan di bawah ini yang benar adalah...

a. $\text{Rank}(A) = 2$ dan $\text{nulitas}(A) = 2$

b. $\text{Rank}(A) = 0$ dan $\text{nulitas}(A) = 3$

c. $\text{Rank}(A) = 3$ dan $\text{nulitas}(A) = 1$

d. $\text{Rank}(A) = 1$ dan $\text{nulitas}(A) = 3$

## Hint

Count the pivots in the echelon form, then use rank plus nullity equals the number of columns.

## Solution

$A$ is already in row echelon form with leading entries in columns 1, 2, and 4, so $\text{Rank}(A) = 3$. With four columns,

$$\text{nulitas}(A) = 4 - 3 = 1.$$

Hence option c is correct. (A SymPy check confirms rank $3$ and nullity $1$.)

## Rubric Notes

Official answer (verbatim): $\text{Rank}(A) = 3$ dan $\text{nulitas}(A) = 1$.