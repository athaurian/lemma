---
id: "alin-quiz-01-2023-q30"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 30
question_label: "30"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$A$ adalah matriks segitiga bawah'
  - key: 'b'
    text: '$A$ berbentuk eselon baris tereduksi'
  - key: 'c'
    text: '$A$ berbentuk eselon baris tapi tidak eselon baris tereduksi'
  - key: 'd'
    text: '$A$ adalah matriks segitiga atas'
correct_choice: 'd'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 29)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 29)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Definisikan $A$ adalah matriks berordo $n \times n$, dengan $(A)_{ij} = 0$ untuk $i \ge j$ dan $(A)_{ij} = i+j$ untuk $i < j$. Manakah pernyataan di bawah ini yang benar

a. $A$ adalah matriks segitiga bawah

b. $A$ berbentuk eselon baris tereduksi

c. $A$ berbentuk eselon baris tapi tidak eselon baris tereduksi

d. $A$ adalah matriks segitiga atas

## Hint

Where are the nonzero entries when the entry is zero whenever the row index is at least the column index?

## Solution

For $i \ge j$ (on and below the main diagonal) the entries are zero, and for $i < j$ (above the diagonal) they are $i+j > 0$. So $A$ is upper triangular, option d.

For $n = 3$,

$$A = \begin{pmatrix} 0 & 3 & 4 \\ 0 & 0 & 5 \\ 0 & 0 & 0 \end{pmatrix},$$

which is not in RREF (the nonzero entries above the diagonal are not leading ones), so b and c fail, and it is not lower triangular (option a).

## Rubric Notes

Moodle review: Question 30, Incorrect, Mark 0.00 out of 1.00 (selected answer: $A$ adalah matriks segitiga bawah).

Official answer (verbatim): $A$ adalah matriks segitiga atas.
