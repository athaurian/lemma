---
id: "alin-quiz-01-2023-q28"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 28
question_label: "28"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Matriks $A$ berada dalam bentuk eselon baris tereduksi.'
  - key: 'b'
    text: 'Semua jawaban lainnya salah'
  - key: 'c'
    text: 'Himpunan solusi dari spl yang direpresentasikan oleh $A$ adalah $\{(t,1-t,t) : t \text{ bilangan riil}\}$'
  - key: 'd'
    text: 'Solusi dari spl yang direpresentasikan oleh $A$ adalah tunggal'
correct_choice: 'c'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 27)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 27)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Misalkan $A$ adalah matriks augmented dari suatu spl

$$A = \begin{pmatrix} 1 & 1 & 0 & 1 \\ 0 & 1 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}$$

Manakah pernyataan di bawah ini yang benar

a. Matriks $A$ berada dalam bentuk eselon baris tereduksi.

b. Semua jawaban lainnya salah

c. Himpunan solusi dari spl yang direpresentasikan oleh $A$ adalah $\{(t,1-t,t) : t \text{ bilangan riil}\}$

d. Solusi dari spl yang direpresentasikan oleh $A$ adalah tunggal

## Hint

Write the equations with unknowns $x_{1}, x_{2}, x_{3}$ and solve for the free variable.

## Solution

The matrix corresponds to

$$x_{1} + x_{2} = 1, \quad x_{2} + x_{3} = 1.$$

Take $x_{3} = t$. Then $x_{2} = 1 - t$ and $x_{1} = 1 - x_{2} = t$, so the solution set is $\{(t, 1-t, t) : t \in \mathbb{R}\}$: option c.

Option a fails: the second column is a pivot column, but the entry above its leading $1$, namely $(A)_{12} = 1$, is nonzero. Option d fails because there is a free variable.

## Rubric Notes

Moodle review: Question 28, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Himpunan solusi dari spl yang direpresentasikan oleh $A$ adalah $\{(t,1-t,t) : t \text{ bilangan riil}\}$.
