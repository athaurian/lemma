---
id: "alin-npc-lk-05-q25"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05-rhkd"
question_number: 8
question_label: "C2"
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "Benar"
  - key: "SALAH"
    text: "Salah"
correct_choice: "BENAR"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK5/LK05_RHKD_Rev01_Nov2025.pdf (p. 7)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $\boldsymbol{u}$ tegak lurus dengan semua vektor di $Row(A)$, maka $A\boldsymbol{u} = \boldsymbol{0}$.

**Benar/Salah**

Alasan/penjelasan:

## Hint

The $i$-th entry of $A\boldsymbol{u}$ is the dot product of the $i$-th row of $A$ with $\boldsymbol{u}$.

## Solution

**BENAR.**

Write the rows of $A$ as $r_{1}, \ldots, r_{m}$. The $i$-th entry of $A\boldsymbol{u}$ is $(A\boldsymbol{u})_{i} = r_{i} \cdot \boldsymbol{u}$. Since $\boldsymbol{u}$ is orthogonal to every vector in $Row(A)$, in particular $r_{i} \cdot \boldsymbol{u} = 0$ for every $i$. Hence $A\boldsymbol{u} = \boldsymbol{0}$.

This is exactly the identity $Row(A)^{\perp} = Null(A)$.
