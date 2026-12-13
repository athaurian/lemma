---
id: "dm1-preclass-quiz-08-q09"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 8 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-08"
question_number: 9
question_label: "9"
points: 10
language: "id"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "3025"
  - "150"
  - "9/2"
  - "34"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_8.md (Question 9)"
rubric_files:
  - "md_01/quizzes/preclass_quiz_8.md (Question 9 answer key)"
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "Moodle multianswer with four numeric fill-ins. correct_choice lists the official answer for each blank in order."
  - "For the infinite series the student entered 4.5 and the official key is 9/2, the same value. The key is kept verbatim in Rubric Notes."
  - "Academic year and term inferred from the printed quiz window (23 to 26 October 2026), the source does not print them."
---

## Problem

Tentukan hasil penjumlahan barisan berikut:

1. $\sum_{k=1}^{10} k^3 =$ [Blank]

2. $\sum_{i=1}^{5} \sum_{j=1}^{4} ij =$ [Blank]

3. $\sum_{k=0}^\infty \left(\frac{1}{3}\right)^{k-1} =$ [Blank]

4. $\sum_{s \in \{1,2,4,8\}} (2s+1) =$ [Blank]

## Hint

Use the closed forms $\sum_{k=1}^{n} k = \frac{n(n+1)}{2}$ and $\sum_{k=1}^{n} k^3 = \left(\frac{n(n+1)}{2}\right)^2$. A double sum over independent indices factors into a product of two sums, and the infinite series is geometric.

## Solution

1. $\sum_{k=1}^{10} k^3 = \left(\frac{10 \cdot 11}{2}\right)^2 = 55^2 = \boxed{3025}$
2. $\sum_{i=1}^{5} \sum_{j=1}^{4} ij = \left(\sum_{i=1}^{5} i\right)\left(\sum_{j=1}^{4} j\right) = 15 \cdot 10 = \boxed{150}$
3. $\sum_{k=0}^\infty \left(\frac{1}{3}\right)^{k-1} = 3 \sum_{k=0}^\infty \left(\frac{1}{3}\right)^k = 3 \cdot \frac{1}{1-\frac{1}{3}} = 3 \cdot \frac{3}{2} = \frac{9}{2} = \boxed{4.5}$
4. $\sum_{s \in \{1,2,4,8\}} (2s+1) = 3 + 5 + 9 + 17 = \boxed{34}$

In item 2 the indices are independent, so the double sum factors. In item 3, factoring out $\left(\frac{1}{3}\right)^{-1} = 3$ produces a geometric series with ratio $\frac{1}{3}$.

## Rubric Notes

Point weight printed in the source: 10.00 out of 10.00 (Question 9, state Correct), with each sub-answer marked 1.00 out of 1.00.

Official answer key (verbatim):
- $\sum_{k=1}^{10} k^3$: 3025
- $\sum_{i=1}^{5} \sum_{j=1}^{4} ij$: 150
- $\sum_{k=0}^\infty \left(\frac{1}{3}\right)^{k-1}$: 9/2 (the student entered 4.5, the same value)
- $\sum_{s \in \{1,2,4,8\}} (2s+1)$: 34

All four values were re-checked with SymPy and match.
