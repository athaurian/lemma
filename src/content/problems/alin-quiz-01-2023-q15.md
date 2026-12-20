---
id: "alin-quiz-01-2023-q15"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 15
question_label: "15"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Ada elemen tidak nol yang bukan 1-utama'
  - key: 'b'
    text: 'Semua jawaban lainnya bisa benar'
  - key: 'c'
    text: 'Matriks identitas'
  - key: 'd'
    text: 'Mempunyai kolom nol'
correct_choice: 'b'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 14)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 14)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

$A$ adalah matriks persegi, berikut ini kemungkinan bentuk eselon baris tereduksinya

a. Ada elemen tidak nol yang bukan 1-utama

b. Semua jawaban lainnya bisa benar

c. Matriks identitas

d. Mempunyai kolom nol

## Hint

The reduced row echelon form is unique, but a square matrix can have any rank from $0$ to $n$. Try small examples.

## Solution

All of the listed shapes can occur for a square matrix:

- a: $\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ is in RREF and has a nonzero entry $2$ that is not a leading 1.
- c: the identity is its own RREF.
- d: $\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ is in RREF and has zero columns.

So b is the answer.

## Rubric Notes

Moodle review: Question 15, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Semua jawaban lainnya bisa benar.
