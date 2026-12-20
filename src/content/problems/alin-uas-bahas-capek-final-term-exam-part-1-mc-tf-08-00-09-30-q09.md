---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q09"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 9
question_label: "9"
points: 1
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: '$|ka| = k|a|$'
  - key: 'b'
    text: '$|a + b|^{2} \ge |a|^{2} + |b|^{2}$'
  - key: 'c'
    text: '$|a| > 0$'
  - key: 'd'
    text: '$|a|^{2} = a \cdot a$'
correct_choice: 'd'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 5)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 5)"
has_diagram: false
has_illegible: false
---

## Problem

Property of vector length in Euclidean space is ....

a. $|ka| = k|a|$

b. $|a + b|^{2} \ge |a|^{2} + |b|^{2}$

c. $|a| > 0$

d. $|a|^{2} = a \cdot a$

## Hint

Check each identity against the definition $|a| = \sqrt{a \cdot a}$ and test edge cases such as $k < 0$ and $a = 0$.

## Solution

- a. Fails for $k < 0$: the correct identity is $|ka| = |k||a|$.
- b. Fails: $|a + b|^{2} = |a|^{2} + |b|^{2} + 2(a \cdot b)$, which can be smaller than $|a|^{2} + |b|^{2}$.
- c. Fails for $a = 0$: the correct property is $|a| \ge 0$.
- d. Holds by definition: $|a|^{2} = a \cdot a$.

## Rubric Notes

Moodle review: Question 9, Correct, Mark 1.00 out of 1.00. Accepted answer: $|a|^{2} = a \cdot a$.

