---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-4 (Kelas A & B, RHKD)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd"
question_number: 3
question_label: "NO 03"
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
correct_choice: "Benar"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A & B (RHKD).pdf (pp. 7-8)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Dot product di $\mathbb{R}^3$ merupakan hasil kali dalam berbobot dengan bobot 1 semua.

## Hint

Write the weighted inner product in general form, then substitute $w_1 = w_2 = w_3 = 1$.

## Solution

**Benar.**

For weights $w_1,w_2,w_3 > 0$, the weighted inner product on $\mathbb{R}^3$ is
$$\langle u,v\rangle_w = w_1u_1v_1 + w_2u_2v_2 + w_3u_3v_3.$$
Each weight is positive, which satisfies the positivity axiom. Taking $w_1 = w_2 = w_3 = 1$ gives
$$\langle u,v\rangle_w = u_1v_1 + u_2v_2 + u_3v_3 = u \cdot v,$$
the ordinary dot product. So the dot product is exactly the weighted inner product whose weights are all $1$.
