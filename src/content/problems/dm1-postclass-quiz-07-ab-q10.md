---
id: "dm1-postclass-quiz-07-ab-q10"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 – Soal B (Discrete Mathematics 1)"
paper_slug: "dm1-postclass-quiz-07-b"
question_number: 4
question_label: "4B"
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

4. [15 poin] Tipe B. Dari 8 mahasiswa IK dan 9 mahasiswa SI akan dibuat kelompok terdiri dari 4 mahasiswa. Ada berapa cara membentuk kepanitiaan tersebut jika minimal 3 mahasiswa berasal dari IK?

## Hint

Split "minimal 3 from IK" into exactly 3 IK and exactly 4 IK. In each case choose the IK members and the SI members independently, then add the two cases.

## Solution

**Tipe B.** A group of 4 with at least 3 IK students falls into two disjoint cases.

- Exactly 3 IK and 1 SI: $\binom{8}{3}\binom{9}{1} = 56 \cdot 9 = 504$.
- Exactly 4 IK and 0 SI: $\binom{8}{4}\binom{9}{0} = 70 \cdot 1 = 70$.

Adding the cases, $504 + 70 = \boxed{574}$ ways.

## Rubric Notes

Point weight printed in the source: 15 points (shared by Tipe A and Tipe B).

Official answer for Tipe B (verbatim from the solution PDF, math in KaTeX):

$$C(8,3)\cdot C(9,1) + C(8,4)\cdot C(9,0) = \frac{8!}{3!\,5!}\cdot\frac{9!}{1!\,8!} + \frac{8!}{4!\,4!}\cdot\frac{9!}{0!\,9!}$$

- $C(8,3)\cdot C(9,1)$ adalah banyaknya cara membuat kelompok tdd 3 mhs IK + 1 mhs SI
- $C(8,4)\cdot C(9,0)$ adalah banyaknya cara membuat kelompok tdd 4 mhs IK + 0 mhs SI

The numeric value $574$ is not printed in the official answer and was computed with SymPy.

Rubrik Penilaian A dan B (verbatim):
- jawaban angka benar (sampai penjabaran faktorial), dengan penjelasan: 15
- jawaban angka benar tapi hanya sampai bentuk kombinasi, dengan penjelasan: 10
- jawaban angka benar (sampai penjabaran faktorial), tanpa penjelasan: 8
- jawaban angka benar (hanya sampai bentuk kombinasi), tanpa penjelasan: 7
- jawaban angka salah dengan penjelasan: 4
- jawaban angka salah tanpa penjelasan: 2
