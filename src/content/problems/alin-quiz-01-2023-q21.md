---
id: "alin-quiz-01-2023-q21"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 21
question_label: "21"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: 'SPL dengan $n$ unknown dan memiliki $n$ satu utama pada bentuk eselon baris tereduksi matriks koefisiennya, maka solusinya tunggal'
  - key: 'b'
    text: 'SPL dengan $n - 1$ unknown dan $n$ persamaan tidak konsisten'
  - key: 'c'
    text: 'SPL dengan $n$ unknown dan $(n - 1)$ persamaan mempunyai tak hingga banyak penyelesaian.'
  - key: 'd'
    text: 'SPL dengan $n$ unknown dan $n$ persamaan mempunyai tak hingga banyak penyelesaian, maka ada dua persamaan yang satu merupakan kelipatan yang lain.'
correct_choice: 'a'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 20)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 20)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Berikut ini adalah pernyataan yang SELALU BENAR tentang SPL

a. SPL dengan $n$ unknown dan memiliki $n$ satu utama pada bentuk eselon baris tereduksi matriks koefisiennya, maka solusinya tunggal

b. SPL dengan $n - 1$ unknown dan $n$ persamaan tidak konsisten

c. SPL dengan $n$ unknown dan $(n - 1)$ persamaan mempunyai tak hingga banyak penyelesaian.

d. SPL dengan $n$ unknown dan $n$ persamaan mempunyai tak hingga banyak penyelesaian, maka ada dua persamaan yang satu merupakan kelipatan yang lain.

## Hint

Count free variables: a leading one in every column leaves no parameter.

## Solution

Option a: if the coefficient matrix has $n$ leading ones and $n$ columns, every column is a pivot column and there is no free variable. A consistent system therefore has a unique solution, which is the intended reading of the statement.

The others are false:

- b: $x = 1$, $2x = 2$ has 1 unknown and 2 equations, and it is consistent.
- c: for $n = 3$, the system $x + y + z = 1$, $x + y + z = 2$ has 2 equations and is inconsistent.
- d: the system $x + y = 1$, $y + z = 1$, $x - z = 0$ has 3 unknowns, 3 equations and infinitely many solutions, yet no equation is a multiple of another.

## Rubric Notes

Moodle review: Question 21, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): SPL dengan $n$ unknown dan memiliki $n$ satu utama pada bentuk eselon baris tereduksi matriks koefisiennya, maka solusinya tunggal.
