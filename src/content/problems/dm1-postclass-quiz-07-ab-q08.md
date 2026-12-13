---
id: dm1-postclass-quiz-07-ab-q08
course: dm1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 07 – Soal B (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-07-b
question_number: 2
question_label: 2B
points: 15
language: id
topics:
- counting-rules
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- md_01/quizzes/postcq_07_ab_solusi.pdf (p. 2)
rubric_files:
- md_01/quizzes/postcq_07_ab_solusi.pdf (p. 2)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (27 November 2026) and the archive filename.
duplicate_of: null
also_appeared_in:
- dm1-postclass-quiz-07-ab-q02
---

## Problem

2. [15 poin] Tipe B. Sebuah nomor identitas mahasiswa terdiri atas 4 angka (0–9) diikuti oleh 2 huruf kapital (A–Z), dengan ketentuan: Huruf tidak boleh berulang, angka tidak boleh berulang, angka pertama tidak boleh 0. Berapa banyak nomor identitas mahasiswa berbeda yang dapat dibentuk?

## Hint

Fill the six positions left to right and multiply the number of choices at each step. Each restriction only removes the symbols already used, plus 0 for the leading digit.

## Solution

**Tipe B.** Count the positions in order.

- First digit: $9$ choices ($1$ through $9$).
- Second digit: $9$ choices (any digit except the first).
- Third digit: $8$ choices (any digit except the first two).
- Fourth digit: $7$ choices (any digit except the first three).
- First letter: $26$ choices.
- Second letter: $25$ choices (any capital letter except the first).

Multiplying,

$$9 \cdot 9 \cdot 8 \cdot 7 \cdot 26 \cdot 25 = 4536 \cdot 650 = \boxed{2948400}.$$

## Rubric Notes

Point weight printed in the source: 15 points (shared by Tipe A and Tipe B).

Official answer for Tipe B (verbatim from the solution PDF): $9.9.8.7.26.25$.
- 9 pilihan untuk angka pertama (tidak boleh 0)
- 9 pilihan untuk angka kedua (tidak boleh sama dengan angka pertama)
- 8 pilihan untuk angka ketiga(tidak boleh sama dengan angka pertama dan kedua)
- 7 pilihan untuk angka keempat (tidak boleh sama dengan angka pertama, kedua, ketiga)
- 26 pilihan untuk huruf kapital pertama
- 25 pilihan untuk huruf kapital kedua (tidak boleh sama dengan huruf pertama

The last official line is missing its closing parenthesis in the source. The product is correct and was rechecked with Python.

Rubrik Penilaian A dan B (verbatim):
- jawaban angka benar dengan penjelasan lengkap: 15
- jawaban angka benar, ada penjelasan tapi hanya untuk 1-2 bagian saja: 12
- jawaban angka sebagian benar, sebagian salah (ada 1 angka yg kurang, dst), ada penjelasan: 8-10
- jawaban angka benar tanpa penjelasan: 10
- jawaban angka salah dengan penjelasan: 4
- jawaban angka salah tanpa penjelasan: 2
