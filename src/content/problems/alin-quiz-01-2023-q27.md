---
id: "alin-quiz-01-2023-q27"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 27
question_label: "27"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$A = B$ untuk sembarang $x$ bilangan riil'
  - key: 'b'
    text: 'Tidak mungkin $A = B$'
  - key: 'c'
    text: '$A = B$ jika $x = 0$'
  - key: 'd'
    text: 'Semua pilihan jawaban lainnya salah'
correct_choice: 'b'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 26)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 26)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Diberikan matriks $A$ dan $B$ sebagai berikut

$$A = \begin{pmatrix} -1 & 3 & x^{2}+2x+1 \\ 2 & x & 2 \\ 1 & 0 & -5 \end{pmatrix} \quad B = \begin{pmatrix} -1 & 3 & -10 \\ 2 & 2x & 2 \\ 1 & 0 & -5 \end{pmatrix}$$

dengan $x$ adalah bilangan riil. Manakah pilihan jawaban di bawah ini yang benar

a. $A = B$ untuk sembarang $x$ bilangan riil

b. Tidak mungkin $A = B$

c. $A = B$ jika $x = 0$

d. Semua pilihan jawaban lainnya salah

## Hint

Two matrices are equal when corresponding entries are equal. Solve the resulting equations for $x$.

## Solution

Comparing entries:

- $(2,2)$: $x = 2x$, so $x = 0$.
- $(1,3)$: $x^{2} + 2x + 1 = -10$, that is $x^{2} + 2x + 11 = 0$.

The second equation has discriminant $4 - 44 < 0$, so it has no real solution, and $x = 0$ fails it anyway ($1 \neq -10$). Hence $A = B$ is impossible for real $x$: option b.

## Rubric Notes

Moodle review: Question 27, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Tidak mungkin $A = B$.
