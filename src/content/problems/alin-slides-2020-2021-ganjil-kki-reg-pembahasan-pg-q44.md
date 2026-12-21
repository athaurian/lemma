---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q44"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 44
question_label: "44"
points: 1
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$T : V \longrightarrow W, T(\mathbf{v}) = -\mathbf{v}$'
  - key: "b"
    text: '$T : R^{2} \longrightarrow R^{3}, T : (a, b) \mapsto (0, a, -a - b)$'
  - key: "c"
    text: '$T : R^{2} \longrightarrow R^{2}, T : (a, b) \mapsto (ab, 2a + b)$'
  - key: "d"
    text: '$T : V \longrightarrow W, T(\mathbf{a}) = 0$'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "The source prints the options with garbled arrow notation, for example T : V → W T(v) = −v. The intended maps were transcribed in order."
---

## Problem

Example of a **non** linear transformation is ...

a. $T : V \longrightarrow W, T(\mathbf{v}) = -\mathbf{v}$

b. $T : R^{2} \longrightarrow R^{3}, T : (a, b) \mapsto (0, a, -a - b)$

c. $T : R^{2} \longrightarrow R^{2}, T : (a, b) \mapsto (ab, 2a + b)$

d. $T : V \longrightarrow W, T(\mathbf{a}) = 0$

## Hint

A linear map must send $(a, b)$ to expressions of degree one in $a$ and $b$, with no products.

## Solution

- a. is linear: $T(\mathbf{u} + \mathbf{v}) = -(\mathbf{u} + \mathbf{v}) = T\mathbf{u} + T\mathbf{v}$ and $T(c\mathbf{v}) = cT\mathbf{v}$.
- b. is linear: each component is a linear combination of $a$ and $b$.
- d. is linear: the zero map.
- c. is not linear: the first component $ab$ is a product, for instance $T((1,0) + (0,1)) = T(1,1) = (1, 3)$, while $T(1,0) + T(0,1) = (0,2) + (0,1) = (0,3)$.

The answer is **c**.

## Rubric Notes

Moodle review: Question 44, Correct, Mark 1.00 out of 1.00. Accepted answer: $T : R^{2} \longrightarrow R^{2}, T : (a, b) \mapsto (ab, 2a + b)$.
