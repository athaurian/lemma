---
id: "alin-npc-lk-08-q13"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 13
question_label: "13"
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
correct_choice: "S"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 14-15)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 14-15)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
---

## Problem

Jika $T(\mathbf{v}) = \mathbf{v} + \mathbf{u}$ untuk suatu vektor taknol $\mathbf{u}$ dan untuk setiap $v$ pada $V$, maka $T$ adalah operator linear.

## Hint

Test the zero vector: a linear map must send $\mathbf{0}$ to $\mathbf{0}$. Alternatively compare $T(k\mathbf{v})$ with $kT(\mathbf{v})$.

## Solution

Salah (False). If $\mathbf{u} \neq \mathbf{0}$, then

$$T(\mathbf{0}) = \mathbf{0} + \mathbf{u} = \mathbf{u} \neq \mathbf{0},$$

so $T$ is not linear. Equivalently, $T(k\mathbf{v}) = k\mathbf{v} + \mathbf{u}$ while $kT(\mathbf{v}) = k\mathbf{v} + k\mathbf{u}$, which differ for $k \neq 1$. Hence $T$ is not a linear transformation, so it is not a linear operator.

## Rubric Notes

Official answer key (Pembahasan LK 8, pp. 14-15), verbatim:

> Salah
>
> Operator linear adalah transformasi linear yang domain dan kodomainnya sama. Misalkan $k \in \mathbb{R}$, kita dapatkan
>
> $$T(k\mathbf{v}) = k\mathbf{v} + \mathbf{u}$$
>
> $$k(v) = k(v + \mathbf{u}) = k\mathbf{v} + k\mathbf{u}$$
>
> Kita dapatkan bahwa transformasi tersebut bukanlah transformasi linear sehingga transformasi tersebut bukanlah operator linear.
