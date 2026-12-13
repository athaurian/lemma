---
id: "dm1-preclass-quiz-08-q07"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 8 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-08"
question_number: 7
question_label: "7"
points: 10
language: "id"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_8.md (Question 7)"
rubric_files:
  - "md_01/quizzes/preclass_quiz_8.md (Question 7 answer key)"
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "Moodle multianswer mixing one multiple choice with three numeric fill-ins. The official key for every sub-answer is recorded in Rubric Notes."
  - "Academic year and term inferred from the printed quiz window (23 to 26 October 2026), the source does not print them."
---

## Problem

Pada seluruh soal berikut, indeks suku dimulai dari 1 (suku pertama adalah ${a_1}$ atau ${b_1}$).

a. Diketahui barisan aritmetika: ${a_n} = 7, 12, 17, 22, \cdots$.

Manakah rumus suku ke-n ${a_n}$ barisan tersebut?

- $a_n=7 \cdot 5^{n-1}$
- $a_n=5n+7$
- $a_n=5n+2$

Berapakah jumlah 10 suku pertama ($S_{10}$)?

b. Diketahui barisan geometri dengan ${b_2} = 6$ dan ${b_5} = 162$.

Hitung suku pertamanya (${b_1}$).

Hitung suku ke-6 ($b_{6}$).

## Hint

For the arithmetic sequence, the common difference is the difference of consecutive terms, and $a_n = a_1 + (n-1)d$ with $S_n = \frac{n}{2}(2a_1 + (n-1)d)$. For the geometric sequence, divide the two known terms to isolate $r^3$.

## Solution

**a.** The common difference is $d = 12 - 7 = 5$ and $a_1 = 7$, so

$$a_n = a_1 + (n-1)d = 7 + 5(n-1) = \boxed{5n + 2}.$$

The first ten terms are $7, 12, 17, \dots, 52$, and

$$S_{10} = \frac{10}{2}(a_1 + a_{10}) = 5(7 + 52) = \boxed{295},$$

which agrees with $\frac{10}{2}(2 \cdot 7 + 9 \cdot 5) = 5 \cdot 59 = 295$.

**b.** For the geometric sequence, $\frac{b_5}{b_2} = r^3 = \frac{162}{6} = 27$, so $r = 3$. Then $b_1 = \frac{b_2}{r} = \boxed{2}$ and $b_6 = b_5 \cdot r = 162 \cdot 3 = \boxed{486}$.

## Rubric Notes

Point weight printed in the source: 10.00 out of 10.00 (Question 7, state Correct), with each sub-answer marked 1.00 out of 1.00.

Official answer key (verbatim):
- a. $a_n=5n+2$
- a. $S_{10} = 295$
- b. $b_1 = 2$
- b. $b_6 = 486$

All four values were re-checked with Python and match.
