---
id: "alin-quiz-02-2023-q15"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 15
question_label: "15"
points: 1
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Baris pertama dan ke-4 dikalikan 2'
  - key: 'b'
    text: 'Menambahkan baris pertama dengan 4 kali baris kedua'
  - key: 'c'
    text: 'Menambahkan baris ke-2 dengan empat kali baris ke-3'
  - key: 'd'
    text: 'Baris ke-3 dikalikan 4'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Diketahui $E$ berukuran $4 \times 4$ matriks elementer dan $\det(E) = 4$, maka berikut ini adalah operasi baris elementer yang digunakan untuk memperoleh $E$ dari $I$:

a. Baris pertama dan ke-4 dikalikan 2

b. Menambahkan baris pertama dengan 4 kali baris kedua

c. Menambahkan baris ke-2 dengan empat kali baris ke-3

d. Baris ke-3 dikalikan 4

## Hint

An elementary matrix comes from $I$ by one row operation. What does each type of operation do to the determinant?

## Solution

An elementary matrix is $I$ after a single row operation, and the determinant records that operation: a row swap gives $-1$, adding a multiple of one row to another gives $1$, and multiplying one row by $k$ gives $k$.

Only d is a single operation with determinant $4$. Option a scales two different rows, which is a product of two elementary operations (determinant $2 \cdot 2 = 4$), not one elementary matrix; b and c are row additions and have determinant $1$.

## Rubric Notes

Moodle review: Question 15, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Baris ke-3 dikalikan 4