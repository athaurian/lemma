---
id: "dm1-preclass-quiz-12-q02"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 12 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-12"
question_number: 2
question_label: "2"
points: 10
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "short-answer"
correct_choice: "35"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_12.md (Question 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "Academic year and term inferred from the printed quiz window (20-23 November 2026), the source does not print them."
---

## Problem

Ada 7 warna berbeda: merah, biru, hijau, kuning, ungu, putih, dan hitam. Kamu ingin memilih 4 warna untuk melukis. Berapa banyak kombinasi warna yang bisa kamu pilih? [abaikan suatu warna dapat dibentuk dari gabungan warna-warna lainnya]

## Hint

The four chosen colors form an unordered set, so the count is the combination $\binom{7}{4}$, not a permutation.

## Solution

Choosing 4 colors out of 7 is an unordered selection, because the same set of colors is chosen no matter in which order they are listed. The number of combinations is

$$\binom{7}{4} = \frac{7!}{4!\,3!} = \frac{7 \cdot 6 \cdot 5}{3 \cdot 2 \cdot 1} = \boxed{35}.$$

So 35 color combinations are available.

## Rubric Notes

Official answer key (verbatim): 35.

Point weight printed in the source: 10.00 out of 10.00 (Question 2, state Correct). No partial-credit scheme is printed. The answer was re-checked with Python `math.comb(7, 4)` and matches.
