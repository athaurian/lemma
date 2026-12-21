---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q08"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 8
question_label: "8"
points: 1
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\langle a, b \rangle = b_{1} + a_{2}b_{2} + 3a_{3}b_{3}$'
  - key: "b"
    text: '$\langle a, b \rangle = 2a_{1}b_{1} + a_{2}b_{2}$'
  - key: "c"
    text: '$f(a, b) = 4a_{1}b_{1} + a_{2}b_{2} - a_{3}b_{3}$'
  - key: "d"
    text: '$f(a, b) = a_{1}b_{1} + 2a_{2}b_{2} + a_{3}b_{3}$'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

Given vector space $R^{3}$ and any vector $a = (a_{1}, a_{2}, a_{3})$ and $b = (b_{1}, b_{2}, b_{3})$, the function that is an inner product in $R^{3}$ is...

a. $\langle a, b \rangle = b_{1} + a_{2}b_{2} + 3a_{3}b_{3}$

b. $\langle a, b \rangle = 2a_{1}b_{1} + a_{2}b_{2}$

c. $f(a, b) = 4a_{1}b_{1} + a_{2}b_{2} - a_{3}b_{3}$

d. $f(a, b) = a_{1}b_{1} + 2a_{2}b_{2} + a_{3}b_{3}$

## Hint

An inner product must be symmetric, bilinear, and positive definite. Test positivity on $f(a, a)$ and look for missing variables.

## Solution

An inner product on $R^{3}$ must be symmetric, linear in each argument, and satisfy $f(a, a) > 0$ for $a \neq 0$.

- a. is not symmetric (the first term is $b_{1}$, not $a_{1}b_{1}$) and $f(a, a) = a_{1} + a_{2}^{2} + 3a_{3}^{2}$ can be negative.
- b. is missing $a_{3}b_{3}$, so $f((0,0,1), (0,0,1)) = 0$ for a nonzero vector.
- c. has $f((0,0,1), (0,0,1)) = -1 < 0$.
- d. is symmetric and bilinear, and $f(a, a) = a_{1}^{2} + 2a_{2}^{2} + a_{3}^{2} > 0$ for $a \neq 0$.

The answer is **d**.

## Rubric Notes

Moodle review: Question 8, Correct, Mark 1.00 out of 1.00. Accepted answer: $f(a, b) = a_{1}b_{1} + 2a_{2}b_{2} + a_{3}b_{3}$.
