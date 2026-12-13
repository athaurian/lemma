---
id: "dm1-preclass-quiz-08-q08"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 8 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-08"
question_number: 8
question_label: "8"
points: 10
language: "id"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$a_n = 2^n$"
  - key: "b"
    text: "$a_n = 3^n + 2^n$"
  - key: "c"
    text: "$a_n = -2^n$"
  - key: "d"
    text: "$a_n = 3^n$"
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_8.md (Question 8)"
rubric_files:
  - "md_01/quizzes/preclass_quiz_8.md (Question 8 answer key)"
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "The source lists the four options without labels. Labels a to d were assigned in the printed order and correct_choice records option d."
  - "Academic year and term inferred from the printed quiz window (23 to 26 October 2026), the source does not print them."
---

## Problem

Mana sajakah di antara barisan berikut yang dapat dinyatakan dalam relasi rekurensi $a_n = a_{n-1} + 6a_{n-2}$?

(Pilihan salah akan mendapatkan penalti)

a. $a_n = 2^n$

b. $a_n = 3^n + 2^n$

c. $a_n = -2^n$

d. $a_n = 3^n$

## Hint

The recurrence is linear and homogeneous, so its characteristic equation is $r^2 = r + 6$. Every solution is a combination of $r^n$ for the roots $r$. Compare each option with that solution space.

## Solution

Rewrite the recurrence as $a_n - a_{n-1} - 6a_{n-2} = 0$. The characteristic equation is

$$r^2 - r - 6 = (r-3)(r+2) = 0,$$

with roots $r = 3$ and $r = -2$. Every solution has the form $c_1 3^n + c_2 (-2)^n$.

- **a.** For $2^n$, the left side is $2^n$ and the right side is $2^{n-1} + 6 \cdot 2^{n-2} = 2^{n-2}(2+6) = 2 \cdot 2^n$, which differ. Not a solution.
- **b.** The $3^n$ part satisfies the recurrence but the $2^n$ part does not, and a sum of a solution and a non-solution is not a solution. Not a solution.
- **c.** For $-2^n$, the right side is $-2^{n-1} + 6(-2^{n-2}) = -2^{n-2}(2+6) = -2 \cdot 2^n$, which differs from $-2^n$. Not a solution, and $(-2)^n$ would satisfy the recurrence but is a different sequence.
- **d.** For $3^n$, the right side is $3^{n-1} + 6 \cdot 3^{n-2} = 3^{n-2}(3+6) = 9 \cdot 3^{n-2} = 3^n$. It is a solution.

Only option d satisfies the recurrence.

## Rubric Notes

Point weight printed in the source: 10.00 out of 10.00 (Question 8, state Correct).

Official correct answer (verbatim, math in KaTeX): $a_n = 3^n$.

The residual $a_n - a_{n-1} - 6a_{n-2}$ was computed symbolically with SymPy for all four options and only $3^n$ reduces to zero.
