---
id: "dm1-preclass-quiz-12-q08"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 12 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-12"
question_number: 8
question_label: "8"
points: 15
language: "id"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "short-answer"
correct_choice: "16800"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_12.md (Question 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "Academic year and term inferred from the printed quiz window (20-23 November 2026), the source does not print them."
---

## Problem

Sebuah kode sandi 6 angka harus disusun dari angka 0 hingga 9. Kode sandi ini harus memenuhi syarat:

Tidak boleh ada dua angka yang sama,
Harus dimulai dengan angka ganjil,
Angka 0 harus berada di posisi kedua atau ketiga.

Berapa banyak cara untuk menyusun kode sandi yang memenuhi syarat ini?

## Hint

Split into two cases depending on whether 0 is in the second or the third position. In each case the first digit is one of the 5 odd digits, and the remaining positions are filled with ordered choices from the digits still unused.

## Solution

The code has 6 distinct digits. The first digit is odd, so it is one of 1, 3, 5, 7, 9, giving 5 choices. Split on the position of 0.

**Case 1: 0 in the second position.** After fixing the first digit and 0, the last 4 positions take distinct digits from the 8 remaining digits, in order:

$$5 \cdot P(8,4) = 5 \cdot 8 \cdot 7 \cdot 6 \cdot 5 = 5 \cdot 1680 = 8400.$$

**Case 2: 0 in the third position.** After fixing the first digit and 0, the second position takes any of the 8 remaining digits, and the last 3 positions take ordered digits from the 7 left:

$$5 \cdot 8 \cdot P(7,3) = 5 \cdot 8 \cdot 7 \cdot 6 \cdot 5 = 5 \cdot 8 \cdot 210 = 8400.$$

The cases are disjoint, so the total is

$$8400 + 8400 = \boxed{16800}.$$

## Rubric Notes

Official answer key (verbatim): 16800.

Point weight printed in the source: 15.00 out of 15.00 (Question 8, state Correct). No partial-credit scheme is printed. The answer was re-checked with Python by counting valid codes with `itertools.permutations` over digit tuples and matches.
