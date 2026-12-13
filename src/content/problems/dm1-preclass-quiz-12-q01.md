---
id: "dm1-preclass-quiz-12-q01"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 12 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-12"
question_number: 1
question_label: "1"
points: 10
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "short-answer"
correct_choice: "210"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_12.md (Question 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "Academic year and term inferred from the printed quiz window (20-23 November 2026), the source does not print them."
---

## Problem

Seorang pelatih memiliki 10 pemain, dan ia ingin memilih 6 pemain untuk mengikuti sebuah pertandingan. Berapa banyak cara pelatih bisa memilih 6 pemain dari 10 pemain yang ada?

## Hint

The order in which the players are picked does not matter, only which 6 players end up in the group, so this is a combination: count $\binom{10}{6}$.

## Solution

The coach selects 6 of the 10 players as an unordered set, since the same group of 6 players results regardless of the order in which they are named. The number of ways is the binomial coefficient

$$\binom{10}{6} = \frac{10!}{6!\,4!} = \frac{10 \cdot 9 \cdot 8 \cdot 7}{4 \cdot 3 \cdot 2 \cdot 1} = \boxed{210}.$$

So the coach can choose the 6 players in 210 ways.

## Rubric Notes

Official answer key (verbatim): 210.

Point weight printed in the source: 10.00 out of 10.00 (Question 1, state Correct). No partial-credit scheme is printed. The answer was re-checked with Python `math.comb(10, 6)` and matches.
