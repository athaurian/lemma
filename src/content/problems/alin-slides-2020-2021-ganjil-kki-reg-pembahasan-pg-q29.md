---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q29"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 29
question_label: "29"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle marked the answer True as incorrect (0.00/1.00), which appears to be a key error: the characteristic polynomial has no zero root, so A is invertible. The discussion annotation reads Coll(A) = Row(A) = R^7."
---

## Problem

If the characteristic equation of $A$ is $(\lambda - 1)(\lambda + 2)^{3}(\lambda + 1)(\lambda - 2)^{2} = 0$, then $\operatorname{Coll}(A) = R^{7}$.

## Hint

A zero eigenvalue is exactly what makes a matrix singular.

## Solution

The characteristic polynomial has degree $1 + 3 + 1 + 2 = 7$, so $A$ is $7 \times 7$. Its roots $1, -2, -1, 2$ are all nonzero, hence $0$ is not an eigenvalue and $\det(A) \neq 0$. An invertible $7 \times 7$ matrix has $\operatorname{Coll}(A) = R^{7}$. The statement is **True**.

## Rubric Notes

Moodle review: Question 29, Incorrect, Mark 0.00 out of 1.00, with the selected answer True crossed out. The mathematics and the discussion annotation (Coll(A) = Row(A) = R^7) both support True, so the printed key appears to be wrong.
