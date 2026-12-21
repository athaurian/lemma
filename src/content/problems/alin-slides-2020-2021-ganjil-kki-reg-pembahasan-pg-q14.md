---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q14"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 14
question_label: "14"
points: 1
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Vector $x + x^{2}$ and $1 + x - x^{2}$ are orthogonal in inner product space $P^{2}$ with inner product function $\langle p, q \rangle = p_{0}q_{0} + p_{1}q_{1} + 3p_{2}q_{2}$ where $p = p_{0} + p_{1}x + p_{2}x^{2}$ dan $q = q_{0} + q_{1}x + q_{2}x^{2}$.

## Hint

Read the coefficients of each polynomial and evaluate the weighted inner product.

## Solution

For $p = x + x^{2}$ the coefficients are $(p_{0}, p_{1}, p_{2}) = (0, 1, 1)$, and for $q = 1 + x - x^{2}$ they are $(q_{0}, q_{1}, q_{2}) = (1, 1, -1)$. Then

$$\langle p, q \rangle = (0)(1) + (1)(1) + 3(1)(-1) = 1 - 3 = -2 \neq 0,$$

so the vectors are not orthogonal. The statement is **False**.

## Rubric Notes

Moodle review: Question 14, Correct, Mark 1.00 out of 1.00. Accepted answer: False.
