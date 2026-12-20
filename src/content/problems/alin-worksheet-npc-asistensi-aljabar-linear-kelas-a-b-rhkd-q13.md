---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q13"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-4 (Kelas A & B, RHKD)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd"
question_number: 13
question_label: "NO 13"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "Benar"
    text: "Benar"
  - key: "Salah"
    text: "Salah"
correct_choice: "Salah"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A & B (RHKD).pdf (pp. 25-26)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diketahui bahwa $a$ berada di $W$ dan $W$ ortogonal komplemen, maka $a$ adalah vektor tidak nol.

## Hint

If $a$ lies in both $W$ and $W^{\perp}$, what is $\langle a,a\rangle$? Apply the positivity axiom.

## Solution

**Salah.**

The only vector in both $W$ and $W^{\perp}$ is the zero vector. Suppose $a \in W \cap W^{\perp}$. Since $a \in W^{\perp}$, $a$ is orthogonal to every vector of $W$, including $a$ itself, which gives
$$\langle a,a\rangle = 0.$$
By the positivity axiom, $\langle a,a\rangle = 0$ implies $a = 0$. Therefore $a$ is the zero vector, not a nonzero vector.
