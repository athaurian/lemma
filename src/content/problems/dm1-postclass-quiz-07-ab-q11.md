---
id: "dm1-postclass-quiz-07-ab-q11"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 – Soal B (Discrete Mathematics 1)"
paper_slug: "dm1-postclass-quiz-07-b"
question_number: 5
question_label: "5B"
points: 15
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "md_01/quizzes/postcq_07_ab_solusi.pdf (p. 5)"
rubric_files:
  - "md_01/quizzes/postcq_07_ab_solusi.pdf (p. 5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term inferred from the printed date (27 November 2026) and the archive filename."
  - "The official Tipe B explanation names Alice instead of Bob; the product is unaffected."
---

## Problem

5. [15 poin] Tipe B. Sebuah kompetisi pemrograman memiliki 7 peserta finalis. Panitia akan memberikan penghargaan untuk juara 1 sampai juara 4. Jika seorang peserta bernama Bob harus mendapatkan salah satu dari empat penghargaan tersebut, berapa banyak kemungkinan susunan pemenang yang dapat terbentuk?

## Hint

Fix Bob's place first. After that, order three of the remaining finalists into the remaining places.

## Solution

**Tipe B.** Bob occupies one of the four awarded places: $4$ choices. Fill the other three places, in order, from the remaining $6$ finalists: $6 \cdot 5 \cdot 4$ ways. The total is

$$4 \cdot 6 \cdot 5 \cdot 4 = \boxed{480},$$

which equals the official product $1 \cdot 6 \cdot 5 \cdot 4 \cdot 4$.

## Rubric Notes

Point weight printed in the source: 15 points (shared by Tipe A and Tipe B).

Official answer for Tipe B (verbatim from the solution PDF, math in KaTeX): $1.6.5.4.4$.
- $1$ untuk memilih Alice (misal Alice juara 1)
- $6.5.4$ untuk permutasi juara 2-4
- $4$ jika Alice adalah juara 2, juara 3 atau juara 4

[Verification Note: the official Tipe B explanation names Alice, but the Tipe B statement is about Bob. The count $4 \cdot 6 \cdot 5 \cdot 4 = 480$ is correct for Bob and was rechecked with Python.]

Rubrik Penilaian A dan B (verbatim):
- jawaban angka benar dengan penjelasan: 15
- jawaban angka benar tanpa penjelasan: 10
- jawaban 1.7.6.5 atau 1.6.5.4 (kurang variasi juara Alice/Bob): 6
- jawaban angka salah dengan penjelasan: 4
- jawaban angka salah tanpa penjelasan: 2
