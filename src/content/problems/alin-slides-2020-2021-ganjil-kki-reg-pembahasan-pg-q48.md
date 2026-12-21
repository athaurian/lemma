---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q48"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 48
question_label: "48"
points: 1
language: "en"
topics:
  - "linear-transformations"
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Reflection over the origin $(0, 0)$'
  - key: "b"
    text: 'Reflection over $y = 2x$'
  - key: "c"
    text: 'Projection onto $y = 2x$'
  - key: "d"
    text: '$90^{\circ}$ rotation counter clock wise'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

Example of a linear transformation that has transformation matrix with determinant equal zero is....

a. Reflection over the origin $(0, 0)$

b. Reflection over $y = 2x$

c. Projection onto $y = 2x$

d. $90^{\circ}$ rotation counter clock wise

## Hint

A zero determinant means the transformation collapses the plane, that is, its image has dimension less than 2.

## Solution

- a. Reflection over the origin is $(x, y) \mapsto (-x, -y)$, with matrix $-I$ and determinant $1$.
- b. A reflection has determinant $-1$.
- d. A rotation has determinant $1$.
- c. An orthogonal projection onto a line has rank 1, its image is a line, so its matrix has determinant $0$.

The answer is **c**.

## Rubric Notes

Moodle review: Question 48, Correct, Mark 1.00 out of 1.00. Accepted answer: Projection onto $y = 2x$.
