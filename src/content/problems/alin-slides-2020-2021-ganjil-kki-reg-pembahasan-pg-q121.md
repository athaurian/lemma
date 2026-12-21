---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q121"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 61
question_label: "61"
points: 1
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 40)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected and highlighted."
---

## Problem

Diketahui bahwa $T$ adalah operator linear di ruang Euclid, maka $\dim(\operatorname{Kernel}(T)) + \dim(\operatorname{Range}(T)) = \operatorname{banyaknya kolom}[T]$.

## Hint

This is the rank-nullity theorem applied to the matrix of $T$.

## Solution

$\operatorname{Kernel}(T) = \operatorname{Null}([T])$ and $\operatorname{Range}(T) = \operatorname{Coll}([T])$, so the identity is exactly

$$\operatorname{nullity}([T]) + \operatorname{rank}([T]) = \text{number of columns of } [T].$$

The statement is **True**.
