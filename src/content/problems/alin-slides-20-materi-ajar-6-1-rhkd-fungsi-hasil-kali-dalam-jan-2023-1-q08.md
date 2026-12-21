---
id: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Fungsi Hasil Kali Dalam (Materi Ajar 6_1, Jan 2023)"
paper_slug: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1"
question_number: 8
question_label: "Buktikan: sifat aditif"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/20_Materi Ajar 6_1 RHKD Fungsi Hasil Kali Dalam Jan 2023 (1).pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide proof exercise from the Fungsi Hasil Kali Dalam deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Sifat hasil kali titik di $\mathbb{R}^{n}$ (3)

Buktikan $\mathbf{a}\cdot(\mathbf{b}+\mathbf{c}) = \mathbf{a}\cdot\mathbf{b} + \mathbf{a}\cdot\mathbf{c}$ untuk setiap $\mathbf{a}$, $\mathbf{b}$ dan $\mathbf{c}$ elemen $\mathbb{R}^{n}$

## Hint

Expand the components of $\mathbf{b}+\mathbf{c}$ and distribute each $a_i$ over the resulting sum.

## Solution

Let $\mathbf{a} = (a_1, \dots, a_n)$, $\mathbf{b} = (b_1, \dots, b_n)$, and $\mathbf{c} = (c_1, \dots, c_n)$. Then $\mathbf{b}+\mathbf{c} = (b_1+c_1, \dots, b_n+c_n)$, so
$$\mathbf{a}\cdot(\mathbf{b}+\mathbf{c}) = \sum_{i=1}^{n} a_i(b_i+c_i) = \sum_{i=1}^{n} (a_ib_i + a_ic_i).$$
Splitting the sum,
$$\sum_{i=1}^{n} (a_ib_i + a_ic_i) = \sum_{i=1}^{n} a_ib_i + \sum_{i=1}^{n} a_ic_i = \mathbf{a}\cdot\mathbf{b} + \mathbf{a}\cdot\mathbf{c}.$$
This is the additivity property.
