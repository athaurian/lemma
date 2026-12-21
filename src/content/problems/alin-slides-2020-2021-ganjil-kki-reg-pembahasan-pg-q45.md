---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q45"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 45
question_label: "45"
points: 1
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Composition of two linear transformation is not commutative, but it is associative.

## Hint

Compare $(T_{1} \circ T_{2})(\mathbf{x})$ with $(T_{2} \circ T_{1})(\mathbf{x})$, and apply the definition of composition three times.

## Solution

Composition is associative, since

$$((T_{1} \circ T_{2}) \circ T_{3})(\mathbf{x}) = T_{1}(T_{2}(T_{3}(\mathbf{x}))) = (T_{1} \circ (T_{2} \circ T_{3}))(\mathbf{x}).$$

It is not commutative in general: for $T_{1}(x, y) = (x, 0)$ and $T_{2}(x, y) = (y, x)$,

$$T_{1} \circ T_{2}(x, y) = (y, 0), \qquad T_{2} \circ T_{1}(x, y) = (0, x),$$

which differ. The statement is **True**.

## Rubric Notes

Moodle review: Question 45, Correct, Mark 1.00 out of 1.00. Accepted answer: True.
