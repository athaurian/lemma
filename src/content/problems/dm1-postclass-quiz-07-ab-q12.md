---
id: dm1-postclass-quiz-07-ab-q12
course: dm1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 07 – Soal B (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-07-b
question_number: 6
question_label: 6B
points: 15
language: id
topics:
- counting-rules
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- md_01/quizzes/postcq_07_ab_solusi.pdf (p. 6)
rubric_files:
- md_01/quizzes/postcq_07_ab_solusi.pdf (p. 6)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (27 November 2026) and the archive filename.
- The source prints the pigeonhole counts as 5.5.5... = 5^10 and 1.(5^10) + 1, with 10 as a superscript confirmed by the span dump.
- The unit-level disclaimer at the end of the solution PDF is transcribed in the Rubric Notes.
duplicate_of: null
also_appeared_in:
- dm1-postclass-quiz-07-ab-q06
---

## Problem

6. [15 poin] Tipe B. Sebuah kuis terdiri dari 10 soal pilihan ganda dengan 5 pilihan soal. Mahasiswa diharuskan memilih tepat satu pilihan (tidak boleh dikosongkan dan tidak boleh memilih lebih dari satu). Berapa minimal mahasiswa yang perlu mengikuti kuis tersebut agar terdapat setidaknya 2 jawaban identik? Jelaskan apa burung dan apa kandang burung dalam kasus ini.

## Hint

An answer sheet is a string of 10 symbols over 5 options: count the possible sheets. Apply the pigeonhole principle with students as pigeons and sheets as holes, using the threshold for 2 per hole.

## Solution

**Tipe B.** Each student's answer sheet is a string of length $10$ over $5$ options, giving $5^{10} = 9765625$ different answer sheets. These sheets are the pigeonholes (sangkar) and the students are the pigeons (burung).

If at most $1$ student uses each sheet, at most $5^{10}$ students fit. Adding one more student forces one sheet to contain $2$ students. The minimum is

$$1 \cdot 5^{10} + 1 = 9765625 + 1 = \boxed{9765626}.$$

## Rubric Notes

Point weight printed in the source: 15 points (shared by Tipe A and Tipe B).

Official answer for Tipe B (verbatim from the solution PDF, math in KaTeX):
- Sangkar: variasi jawaban kuis, yaitu $5.5.5.5.5.5.5.5.5.5 = 5^{10}$
- Burung: mahasiswa yang mengikuti kuis tersebut
- Minimal mahasiswa yang perlu mengikuti kuis $= 1\cdot(5^{10}) + 1$

Rubrik Penilaian A dan B (verbatim):
- jawaban minimal mhs yang mengikuti kuis, burung dan sangkar benar: 15
- hanya jawaban akhir (misal $2\cdot(4^{10}) + 1$ utk soal A), tanpa penjelasan: 10
- sangkar salah, tapi minimal mhs yg perlu ikut benar: 8
- jawaban angka salah dengan penjelasan: 4
- jawaban angka salah tanpa penjelasan: 2

Unit-level disclaimer printed at the end of the solution PDF (verbatim):
- Rubrik penilaian ini hanya berlaku untuk penilaian Post-Class Quiz 7
- Di UAS nanti, rubrik penilaian akan dibuat oleh Dosen Pengoreksi soal kombinatorik dan bisa jadi sangat berbeda dengan rubrik penilaian di PCQ ini.
