---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q15"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-4 (Kelas A & B, RHKD)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd"
question_number: 15
question_label: "NO 15"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A & B (RHKD).pdf (pp. 29-30)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Benar/Salah) Hasil kali titik di $\mathbb{R}^n$ adalah hasil kali dalam berbobot.

## Hint

Write the weighted inner product with general positive weights and substitute $1$ for every weight.

## Solution

**Benar.**

The weighted inner product on $\mathbb{R}^n$ with weights $w_1,\dots,w_n > 0$ is
$$\langle u,v\rangle_w = w_1u_1v_1 + \cdots + w_nu_nv_n.$$
Taking $w_1 = \cdots = w_n = 1$ gives
$$\langle u,v\rangle_w = u_1v_1 + \cdots + u_nv_n = u \cdot v,$$
the ordinary dot product. The dot product is the weighted inner product whose weights are all $1$, which makes the statement true.
