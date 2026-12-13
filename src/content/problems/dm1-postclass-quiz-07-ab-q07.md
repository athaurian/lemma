---
id: dm1-postclass-quiz-07-ab-q07
course: dm1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 07 – Soal B (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-07-b
question_number: 1
question_label: 1B
points: 10
language: id
topics:
- counting-rules
difficulty: 1
question_format: open
verification: rubric-verified
source_files:
- md_01/quizzes/postcq_07_ab_solusi.pdf (p. 1)
rubric_files:
- md_01/quizzes/postcq_07_ab_solusi.pdf (p. 1)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (27 November 2026) and the archive filename.
duplicate_of: null
also_appeared_in:
- dm1-postclass-quiz-07-ab-q01
---

## Problem

1. [10 poin] Tipe B. Kantin A menjual 4 jenis makanan dan 5 jenis minuman. Kantin B menjual 10 jenis makanan dan 5 jenis minuman. Jika seseorang hanya bisa membeli tepat satu makanan dan tepat satu minuman di salah satu kantin (tidak bisa makanan di A lalu minuman di B), berapa banyak kemungkinan seseorang membeli makanan dan minuman di Kantin A atau Kantin B? Hitung sampai angka akhir!

## Hint

Treat the two kantins as disjoint cases. Inside one kantin, choosing a food and a drink is a sequence of two independent choices: multiply them. A purchase is made entirely in one kantin, so add the two totals.

## Solution

**Tipe B.** Kantin A sells $4$ food choices and $5$ drink choices, giving $4 \cdot 5 = 20$ food-and-drink pairs. Kantin B sells $10 \cdot 5 = 50$ pairs. Since the two kantins cannot be mixed, the cases are disjoint and the totals add:

$$4 \cdot 5 + 10 \cdot 5 = 20 + 50 = \boxed{70}.$$

The number of possible purchases is $70$.

## Rubric Notes

Point weight printed in the source: 10 points (shared by Tipe A and Tipe B).

Official answer for Tipe B (verbatim from the solution PDF, math in KaTeX): $4.5 + 10.5 = 20 + 50 = 70$.
- $4.5$ cara untuk memilih makanan dan minuman di kantin A
- $10.5$ cara untuk memilih makanan dan minuman di kantin B

Rubrik Penilaian A dan B (verbatim):
- jawaban angka benar dengan penjelasan: 10
- jawaban angka benar tanpa penjelasan: 7
- cara sudah benar, tapi ada salah hitung di salah satu bagian: 7
- cara di kantin A benar, B benar, tapi dikali bukan ditambah: 5
- jawaban angka salah dengan penjelasan: 3
- jawaban angka salah tanpa penjelasan, atau hanya menulis ulang soal: 1
