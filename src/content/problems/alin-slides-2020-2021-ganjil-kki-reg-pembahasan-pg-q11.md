---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q11"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 11
question_label: "11"
points: 1
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\sqrt{6}$'
  - key: "b"
    text: '3'
  - key: "c"
    text: '$\sqrt{10}$'
  - key: "d"
    text: '10'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 5)"
rubric_files: []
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

Write $p$ as a coefficient vector and compute $\langle p, p \rangle$ with the weighted inner product.

## Solution

The polynomial $p(x) = 1 + 0x + 2x^{2} + 0x^{3}$ has coefficient vector $(1, 0, 2, 0)$. Then

$$\langle p, p \rangle = 2(1)(1) + (0)(0) + 2(2)(2) + (0)(0) = 2 + 8 = 10,$$

so the length is $|p| = \sqrt{10}$. The answer is **c**.

## Rubric Notes

Moodle review: Question 11, Correct, Mark 1.00 out of 1.00. Accepted answer: $\sqrt{10}$.
