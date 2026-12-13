---
id: "dm1-preclass-quiz-12-q05"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 12 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-12"
question_number: 5
question_label: "5"
points: 10
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "short-answer"
correct_choice: "210"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_12.md (Question 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "Academic year and term inferred from the printed quiz window (20-23 November 2026), the source does not print them."
---

## Problem

Dalam sebuah lomba, terdapat 7 peserta yang akan menentukan urutan juara 1, 2, dan 3. Berapa banyak cara yang mungkin untuk menentukan juara 1, 2, dan 3 dari 7 peserta?

## Hint

The rank order matters (champion, runner-up, and third place are distinct), so count ordered selections: $7$ choices for first, then $6$, then $5$.

## Solution

Assigning the three distinct ranks to three different participants is an ordered selection without repetition:

$$P(7,3) = 7 \cdot 6 \cdot 5 = \boxed{210}.$$

Equivalently, $\binom{7}{3} \cdot 3! = 35 \cdot 6 = 210$. So 210 ranking outcomes are possible.

## Rubric Notes

Official answer key (verbatim): 210.

Point weight printed in the source: 10.00 out of 10.00 (Question 5, state Correct). No partial-credit scheme is printed. The answer was re-checked with Python `math.perm(7, 3)` and matches.
