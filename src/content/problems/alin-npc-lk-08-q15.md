---
id: "alin-npc-lk-08-q15"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 15
question_label: "15"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 15)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 14-15)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
---

## Problem

Jika $T$ adalah transformasi linear dan $T(\mathbf{a}) = \mathbf{u}$ dan $T(\mathbf{b}) = \mathbf{v}$, maka berlaku $T(\mathbf{a} - 3\mathbf{b}) = \mathbf{u} - 3\mathbf{v}$.

## Hint

Use additivity and homogeneity: pull the subtraction and the scalar factor out of $T$.

## Solution

Benar (True). Using $T(\mathbf{x} - \mathbf{y}) = T(\mathbf{x}) - T(\mathbf{y})$ and $T(k\mathbf{y}) = kT(\mathbf{y})$,

$$T(\mathbf{a} - 3\mathbf{b}) = T(\mathbf{a}) - T(3\mathbf{b}) = T(\mathbf{a}) - 3T(\mathbf{b}) = \mathbf{u} - 3\mathbf{v}.$$

## Rubric Notes

Official answer key (Pembahasan LK 8, p. 15), verbatim:

> Benar
>
> $$T(\mathbf{a} - 3\mathbf{b}) = T(\mathbf{a}) - T(3\mathbf{b})$$
>
> $$= T(\mathbf{a}) - 3T(\mathbf{b})$$
>
> $$= \mathbf{u} - 3\mathbf{v}$$
