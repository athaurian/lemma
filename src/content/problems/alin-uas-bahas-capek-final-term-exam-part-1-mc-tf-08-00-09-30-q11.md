---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q11"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 11
question_label: "11"
points: 1
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\sqrt{6}$'
  - key: 'b'
    text: '3'
  - key: 'c'
    text: '$\sqrt{10}$'
  - key: 'd'
    text: '10'
correct_choice: 'c'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 5)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "The source writes P3 (P with superscript 3) for the polynomial space."
---

## Problem

If polynomial $a = a_{0} + a_{1}x + a_{2}x^{2} + a_{3}x^{3}$ in $P^{3}$ has inner product $\langle a, b \rangle = 2a_{0}b_{0} + a_{1}b_{1} + 2a_{2}b_{2} + a_{3}b_{3}$, then the length of $p(x) = 2x^{2} + 1$ is...

a. $\sqrt{6}$

b. 3

c. $\sqrt{10}$

d. 10

## Hint

Write $p$ in the coefficient form $(a_{0}, a_{1}, a_{2}, a_{3})$ and compute $\langle p, p \rangle$ with the given weighted inner product.

## Solution

The polynomial $p(x) = 1 + 0x + 2x^{2} + 0x^{3}$ has coefficient vector $(1, 0, 2, 0)$. Then

$$\langle p, p \rangle = 2(1)(1) + (0)(0) + 2(2)(2) + (0)(0) = 2 + 8 = 10,$$

so the length is $|p| = \sqrt{\langle p, p \rangle} = \sqrt{10}$.

## Rubric Notes

Moodle review: Question 11, Correct, Mark 1.00 out of 1.00. Accepted answer: $\sqrt{10}$.

