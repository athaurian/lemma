---
id: dm1-postclass-quiz-07-ab-q06
course: dm1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 07 – Soal A (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-07-a
question_number: 6
question_label: 6A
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
- The source prints the pigeonhole counts as 4.4.4... = 4^10 and 2.(4^10) + 1, with 10 as a superscript confirmed by the span dump.
duplicate_of: dm1-postclass-quiz-07-ab-q12
also_appeared_in:
- dm1-postclass-quiz-07-ab-q12
---

## Problem

6. [15 poin] Tipe A. Sebuah kuis terdiri dari 10 soal pilihan ganda dengan 4 pilihan soal. Mahasiswa diharuskan memilih tepat satu pilihan (tidak boleh dikosongkan dan tidak boleh memilih lebih dari satu). Berapa minimal mahasiswa yang perlu mengikuti kuis tersebut agar terdapat setidaknya 3 jawaban identik? Jelaskan apa burung dan apa kandang burung dalam kasus ini.

## Hint

An answer sheet is a string of 10 symbols over 4 options: count the possible sheets. Apply the pigeonhole principle with students as pigeons and sheets as holes, using the threshold for 3 per hole.

## Solution

**Tipe A.** Each student's answer sheet is a string of length $10$ over $4$ options, giving $4^{10} = 1048576$ different answer sheets. These sheets are the pigeonholes (sangkar) and the students are the pigeons (burung).

If at most $2$ students share each sheet, at most $2 \cdot 4^{10}$ students fit. Adding one more student forces one sheet to contain $3$ students. The minimum is

$$2 \cdot 4^{10} + 1 = 2 \cdot 1048576 + 1 = \boxed{2097153}.$$

## Rubric Notes

Point weight printed in the source: 15 points (shared by Tipe A and Tipe B).

Official answer for Tipe A (verbatim from the solution PDF, math in KaTeX):
- Sangkar: variasi jawaban kuis, yaitu $4.4.4.4.4.4.4.4.4.4 = 4^{10}$
- Burung: mahasiswa yang mengikuti kuis tersebut
- Minimal mahasiswa yang perlu mengikuti kuis $= 2\cdot(4^{10}) + 1$

Rubrik Penilaian A dan B (verbatim):
- jawaban minimal mhs yang mengikuti kuis, burung dan sangkar benar: 15
- hanya jawaban akhir (misal $2\cdot(4^{10}) + 1$ utk soal A), tanpa penjelasan: 10
- sangkar salah, tapi minimal mhs yg perlu ikut benar: 8
- jawaban angka salah dengan penjelasan: 4
- jawaban angka salah tanpa penjelasan: 2
