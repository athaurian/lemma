---
id: "dm1-preclass-quiz-12-q03"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 12 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-12"
question_number: 3
question_label: "3"
points: 12.5
language: "id"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "short-answer"
correct_choice: "9856"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_12.md (Question 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "Academic year and term inferred from the printed quiz window (20-23 November 2026), the source does not print them."
---

## Problem

Di sebuah kelas terdapat 20 siswa (12 laki-laki dan 8 perempuan). Kita ingin membentuk kelompok belajar beranggotakan 5 orang dengan syarat:

Minimal ada 2 perempuan dan 2 laki-laki.

Ada berapa banyak cara untuk membentuk kelompok tersebut?

## Hint

Split into cases by the number of women in the group. A group of 5 with at least 2 women and at least 2 men can only have 2 women and 3 men, or 3 women and 2 men. Multiply combinations within each case and add the cases.

## Solution

The 20 students split into 12 men and 8 women. In a group of 5 with at least 2 women and at least 2 men, the number of women can be 2 or 3 (4 women would leave only 1 man, which violates the condition).

**Case 1: 2 women and 3 men.**

$$\binom{8}{2}\binom{12}{3} = 28 \cdot 220 = 6160.$$

**Case 2: 3 women and 2 men.**

$$\binom{8}{3}\binom{12}{2} = 56 \cdot 66 = 3696.$$

The cases are disjoint, so the total is

$$6160 + 3696 = \boxed{9856}.$$

So the number of possible study groups is 9856.

## Rubric Notes

Official answer key (verbatim): 9856.

Point weight printed in the source: 12.50 out of 12.50 (Question 3, state Correct). No partial-credit scheme is printed. The answer was re-checked with Python by summing `math.comb(8, 2) * math.comb(12, 3) + math.comb(8, 3) * math.comb(12, 2)` and matches.
