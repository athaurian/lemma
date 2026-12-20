---
id: "alin-quiz-01-2023-q33"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 33
question_label: "33"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Unknown $b$ tidak muncul di baris pertama, dan 1-utama baris sebelumnya lebih ke kiri'
  - key: 'b'
    text: 'Menentukan 1-utama di baris ke-1'
  - key: 'c'
    text: 'Unknown $a$ tidak muncul di baris ke-2, dan 1-utama baris berikutnya lebih ke kanan'
  - key: 'd'
    text: 'Menentukan 1-utama di baris ke-2'
correct_choice: 'c'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 32)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 32)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Diberikan SPL dalam matriks augmented dengan unknown: $a$, $b$, $c$

$$\begin{pmatrix} 1 & 0 & 0 & 10 \\ 2 & 2 & 0 & 5 \\ 2 & 1 & 1 & 3 \end{pmatrix}$$

Pada SPL di atas diterapkan OBE berikut: $R_{2} \leftarrow R_{2} - 2R_{1}$. Tujuan OBE tersebut adalah:

a. Unknown $b$ tidak muncul di baris pertama, dan 1-utama baris sebelumnya lebih ke kiri

b. Menentukan 1-utama di baris ke-1

c. Unknown $a$ tidak muncul di baris ke-2, dan 1-utama baris berikutnya lebih ke kanan

d. Menentukan 1-utama di baris ke-2

## Hint

Look at the first column: the operation removes the entry $2$ in row 2 using the leading $1$ of row 1.

## Solution

After $R_{2} \leftarrow R_{2} - 2R_{1}$,

$$\begin{pmatrix} 1 & 0 & 0 & 10 \\ 0 & 2 & 0 & -15 \\ 2 & 1 & 1 & 3 \end{pmatrix}.$$

The coefficient of $a$ in row 2 is now zero, so the leading $1$ of the next row must lie further to the right. That is exactly option c.

## Rubric Notes

Moodle review: Question 33, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Unknown $a$ tidak muncul di baris ke-2, dan 1-utama baris berikutnya lebih ke kanan.
