---
id: "dm1-preclass-quiz-13-q08"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-13"
question_number: 8
question_label: "8"
points: 12
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "short-answer"
correct_choice: "-1920"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_13.md (Question 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 8 marked Correct (12.00/12.00)."
  - "Academic year and term inferred from the printed quiz window (27-30 November 2026), the source does not print them."
---

## Problem

Koefisien dari $x^7y^3$ pada ekspansi $(2x-\frac{1}{2}y)^{10}$ adalah:

Jawaban berupa hasil akhir bilangan bulat tanpa separator apapun (contoh: 1400500).

## Hint

Use the binomial theorem. The $x^7y^3$ term takes $x$ from 7 factors and $y$ from the other 3.

## Solution

The general term is $\binom{10}{k}(2x)^{10-k}\left(-\frac{1}{2}y\right)^{k}$. The exponent of $x$ is $10-k$, so $x^7y^3$ requires $k = 3$. The coefficient is

$$\binom{10}{7} \cdot 2^7 \cdot \left(-\frac{1}{2}\right)^3 = 120 \cdot 128 \cdot \left(-\frac{1}{8}\right) = \boxed{-1920}.$$

## Rubric Notes

Official answer key (verbatim): -1920.

Point weight printed in the source: 12.00 out of 12.00 (Question 8, state Correct). No partial-credit scheme is printed. The answer was re-checked with SymPy by expanding $(2x-\frac{1}{2}y)^{10}$ and reading the coefficient of $x^7y^3$, which is -1920.
