---
id: "alin-npc-lk-08-q14"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 14
question_label: "14"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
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
rubric_typo_suspected: true
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
---

## Problem

$T$ adalah transformasi linear satu-satu, maka $\operatorname{kernel}(T) = \{\mathbf{0}\}$.

## Hint

If $T(\mathbf{u}) = \mathbf{0}$, compare it with $T(\mathbf{0}) = \mathbf{0}$ and use injectivity.

## Solution

Benar (True). Let $\mathbf{u} \in \operatorname{kernel}(T)$, so $T(\mathbf{u}) = \mathbf{0}$. Since $T$ is linear, $T(\mathbf{0}) = \mathbf{0}$, hence $T(\mathbf{u}) = T(\mathbf{0})$. Injectivity gives $\mathbf{u} = \mathbf{0}$. Therefore $\operatorname{kernel}(T) = \{\mathbf{0}\}$. (Conversely, $\operatorname{kernel}(T) = \{\mathbf{0}\}$ implies $T$ is one-to-one, so the two conditions are equivalent.)

## Rubric Notes

Official answer key (Pembahasan LK 8, p. 15), verbatim:

> Benar
>
> Misalkan $\mathbf{u}$ dan $\mathbf{v}$ adalah dua vektor yang sama di domain sehingga
>
> $$T(\mathbf{u}) = T(\mathbf{v})$$
>
> Karena $T$ adalah transformasi linear, maka
>
> $$T(\mathbf{u}) = T(\mathbf{v})$$
>
> $$T(\mathbf{u}) - T(\mathbf{v}) = \mathbf{0}$$
>
> $$T(\mathbf{u} - \mathbf{v}) = \mathbf{0}$$
>
> $$T(\mathbf{0}) = \mathbf{0}$$
>
> Kita dapatkan $\operatorname{kernel}(T) = \{\mathbf{0}\}$

[Verification Note: The printed proof should conclude $\mathbf{u} - \mathbf{v} = \mathbf{0}$ from $T(\mathbf{u} - \mathbf{v}) = \mathbf{0} = T(\mathbf{0})$ by injectivity. The printed line $T(\mathbf{0}) = \mathbf{0}$ skips that step, and "dua vektor yang sama" should read "dua vektor di domain dengan $T(\mathbf{u}) = T(\mathbf{v})$".]
