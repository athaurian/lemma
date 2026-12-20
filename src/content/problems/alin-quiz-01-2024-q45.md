---
id: "alin-quiz-01-2024-q45"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 45
question_label: "45"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: "SPL dengan $n$ unknown dan $(n - 1)$ persamaan mempunyai tak hingga banyak penyelesaian."
  - key: "b"
    text: "SPL dengan $n$ unknown dan memiliki $n$ satu utama pada bentuk eselon baris tereduksi matriks koefisiennya, maka solusinya tunggal"
  - key: "c"
    text: "SPL dengan $n$ unknown dan $n$ persamaan mempunyai tak hingga banyak penyelesaian, maka ada dua persamaan yang satu merupakan kelipatan yang lain."
  - key: "d"
    text: "SPL dengan $n - 1$ unknown dan $n$ persamaan tidak konsisten"
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 35)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 35)"
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini adalah pernyataan yang SELALU BENAR tentang SPL

## Hint

Count pivots: $n$ leading ones in an $n$-column coefficient matrix fill every column.

## Solution

Option b is always true: if the RREF of the $n \times n$ coefficient matrix has $n$ leading ones, its rank is $n$, every column is a pivot column and the RREF is $I$. Then $A$ is invertible and the system has the unique solution $A^{-1}\mathbf{b}$.

The others are not always true:

- a. With $n$ unknowns and $n - 1$ equations the system can be inconsistent, for example $x_{1} = 0$, $x_{1} = 1$ (for $n = 3$), or $0x_{1} + 0x_{2} = 1$.
- c. A system such as $x + y = 0$, $y + z = 0$, $x - z = 0$ (three equations, three unknowns) has infinitely many solutions, yet no equation is a multiple of another.
- d. $x_{1} = 1$, $2x_{1} = 2$ with $n = 2$ has one unknown and two equations, and it is consistent.

The correct choice is b.

## Rubric Notes

Moodle review: Question 45, Correct (1.00/1.00). Accepted answer: SPL dengan $n$ unknown dan memiliki $n$ satu utama pada bentuk eselon baris tereduksi matriks koefisiennya, maka solusinya tunggal.
