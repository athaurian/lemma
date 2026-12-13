---
id: "dm1-postclass-quiz-07-ab-q04"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 – Soal A (Discrete Mathematics 1)"
paper_slug: "dm1-postclass-quiz-07-a"
question_number: 4
question_label: "4A"
points: 15
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/postcq_07_ab_solusi.pdf (p. 4)"
rubric_files:
  - "md_01/quizzes/postcq_07_ab_solusi.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term inferred from the printed date (27 November 2026) and the archive filename."
---

## Problem

4. [15 poin] Tipe A. Dari 8 mahasiswa IK dan 9 mahasiswa SI akan dibuat kelompok terdiri dari 4 mahasiswa. Ada berapa cara membentuk kepanitiaan tersebut jika minimal 3 mahasiswa berasal dari SI?

## Hint

Split "minimal 3 from SI" into exactly 3 SI and exactly 4 SI. In each case choose the SI members and the IK members independently, then add the two cases.

## Solution

**Tipe A.** A group of 4 with at least 3 SI students falls into two disjoint cases.

- Exactly 3 SI and 1 IK: $\binom{9}{3}\binom{8}{1} = 84 \cdot 8 = 672$.
- Exactly 4 SI and 0 IK: $\binom{9}{4}\binom{8}{0} = 126 \cdot 1 = 126$.

Adding the cases, $672 + 126 = \boxed{798}$ ways.

## Rubric Notes

Point weight printed in the source: 15 points (shared by Tipe A and Tipe B).

Official answer for Tipe A (verbatim from the solution PDF, math in KaTeX):

$$C(9,3)\cdot C(8,1) + C(9,4)\cdot C(8,0) = \frac{9!}{3!\,6!}\cdot\frac{8!}{1!\,7!} + \frac{9!}{4!\,5!}\cdot\frac{8!}{0!\,8!}$$

- $C(9,3)\cdot C(8,1)$ adalah banyaknya cara membuat kelompok tdd 3 mhs SI + 1 mhs IK
- $C(9,4)\cdot C(8,0)$ adalah banyaknya cara membuat kelompok tdd 4 mhs SI + 0 mhs IK

The numeric value $798$ is not printed in the official answer and was computed with SymPy.

Rubrik Penilaian A dan B (verbatim):
- jawaban angka benar (sampai penjabaran faktorial), dengan penjelasan: 15
- jawaban angka benar tapi hanya sampai bentuk kombinasi, dengan penjelasan: 10
- jawaban angka benar (sampai penjabaran faktorial), tanpa penjelasan: 8
- jawaban angka benar (hanya sampai bentuk kombinasi), tanpa penjelasan: 7
- jawaban angka salah dengan penjelasan: 4
- jawaban angka salah tanpa penjelasan: 2
