---
id: "alin-quiz-03-2024-q09"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 9
question_label: "9"
points: 1
language: "id"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\text{Rank}(A)$ sama dengan $\text{Rank}([A|\mathbf{b}])$'
  - key: 'b'
    text: '$A$ adalah matriks persegi'
  - key: 'c'
    text: 'Vektor $\mathbf{b}$ berada pada ruang kolom $A$'
  - key: 'd'
    text: 'Himpunan vektor-vektor kolom dari $A$ bebas linier'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

SPL $A_{m \times n}\mathbf{x} = \mathbf{b}$ yang memiliki solusi paling banyak satu, pernyataan berikut ini yang pasti BENAR adalah

a. $\text{Rank}(A)$ sama dengan $\text{Rank}([A|\mathbf{b}])$

b. $A$ adalah matriks persegi

c. Vektor $\mathbf{b}$ berada pada ruang kolom $A$

d. Himpunan vektor-vektor kolom dari $A$ bebas linier

## Hint

At most one solution means there is no free variable. What does that say about the number of pivots?

## Solution

If the system has two different solutions, their difference is a nonzero solution of $A\mathbf{x} = \mathbf{0}$, so having at most one solution means the null space is $\{\mathbf{0}\}$, that is, $\text{Nulitas}(A) = 0$. With $n$ columns, $\text{Rank}(A) = n$: all columns are pivot columns, so the columns of $A$ are linearly independent. Option d is therefore certainly true.

Options a and c are equivalent to consistency and need not hold: the system may have no solution at all. Option b is not implied, $A$ can be $m \times n$ with $m \neq n$ as long as the columns are independent.

## Rubric Notes

Official answer (verbatim): Himpunan vektor-vektor kolom dari $A$ bebas linier.