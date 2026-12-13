---
id: "dm1-postclass-quiz-07-ab-q05"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 – Soal A (Discrete Mathematics 1)"
paper_slug: "dm1-postclass-quiz-07-a"
question_number: 5
question_label: "5A"
points: 15
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/postcq_07_ab_solusi.pdf (p. 5)"
rubric_files:
  - "md_01/quizzes/postcq_07_ab_solusi.pdf (p. 5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term inferred from the printed date (27 November 2026) and the archive filename."
---

## Problem

5. [15 poin] Tipe A. Sebuah kompetisi pemrograman memiliki 8 peserta finalis. Panitia akan memberikan penghargaan untuk juara 1 sampai juara 4. Jika seorang peserta bernama Alice harus mendapatkan salah satu dari empat penghargaan tersebut, berapa banyak kemungkinan susunan pemenang yang dapat terbentuk?

## Hint

Fix Alice's place first. After that, order three of the remaining finalists into the remaining places.

## Solution

**Tipe A.** Alice occupies one of the four awarded places: $4$ choices. Fill the other three places, in order, from the remaining $7$ finalists: $7 \cdot 6 \cdot 5$ ways. The total is

$$4 \cdot 7 \cdot 6 \cdot 5 = \boxed{840},$$

which equals the official product $1 \cdot 7 \cdot 6 \cdot 5 \cdot 4$.

## Rubric Notes

Point weight printed in the source: 15 points (shared by Tipe A and Tipe B).

Official answer for Tipe A (verbatim from the solution PDF, math in KaTeX): $1.7.6.5.4$.
- $1$ untuk memilih Alice (misal Alice juara 1)
- $7.6.5$ untuk permutasi juara 2-4
- $4$ jika Alice adalah juara 2, juara 3 atau juara 4

Rubrik Penilaian A dan B (verbatim):
- jawaban angka benar dengan penjelasan: 15
- jawaban angka benar tanpa penjelasan: 10
- jawaban 1.7.6.5 atau 1.6.5.4 (kurang variasi juara Alice/Bob): 6
- jawaban angka salah dengan penjelasan: 4
- jawaban angka salah tanpa penjelasan: 2
