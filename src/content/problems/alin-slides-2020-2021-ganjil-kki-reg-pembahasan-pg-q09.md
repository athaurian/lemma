---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q09"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 9
question_label: "9"
points: 1
language: "en"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$|ka| = k|a|$'
  - key: "b"
    text: '$|a + b|^{2} \ge |a|^{2} + |b|^{2}$'
  - key: "c"
    text: '$|a| > 0$'
  - key: "d"
    text: '$|a|^{2} = a \cdot a$'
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

Property of vector length in Euclidean space is ....

a. $|ka| = k|a|$

b. $|a + b|^{2} \ge |a|^{2} + |b|^{2}$

c. $|a| > 0$

d. $|a|^{2} = a \cdot a$

## Hint

Check each identity against $|a| = \sqrt{a \cdot a}$ and test edge cases such as $k < 0$ and $a = 0$.

## Solution

- a. fails for $k < 0$, the correct identity is $|ka| = |k||a|$.
- b. fails: $|a + b|^{2} = |a|^{2} + |b|^{2} + 2(a \cdot b)$, which can be smaller than $|a|^{2} + |b|^{2}$.
- c. fails for $a = 0$, the correct property is $|a| \ge 0$.
- d. is the definition: $|a|^{2} = a \cdot a$.

The answer is **d**.

## Rubric Notes

Moodle review: Question 9, Correct, Mark 1.00 out of 1.00. Accepted answer: $|a|^{2} = a \cdot a$.
