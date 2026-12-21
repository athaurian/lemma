---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q101"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 41
question_label: "41"
points: 1
language: "id"
topics:
  - "linear-transformations"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 33)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected and highlighted."
---

## Problem

Jika $T$ adalah operator linear satu-satu di ruang euclid $R^{n}$, maka $\operatorname{Range}(T) = R^{n}$

## Hint

Rank-nullity on a square matrix: one-to-one means nullity 0.

## Solution

The matrix $[T]$ is $n \times n$. One-to-one means $\operatorname{Null}([T]) = \{\mathbf{0}\}$, so by rank-nullity

$$\operatorname{rank}([T]) = n - 0 = n.$$

Hence the column space of $[T]$ is all of $R^{n}$, that is, $\operatorname{Range}(T) = R^{n}$. The statement is **True**.
