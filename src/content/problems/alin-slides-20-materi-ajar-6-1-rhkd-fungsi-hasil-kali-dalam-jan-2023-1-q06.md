---
id: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Fungsi Hasil Kali Dalam (Materi Ajar 6_1, Jan 2023)"
paper_slug: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1"
question_number: 6
question_label: "Buktikan: sifat simetris"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/20_Materi Ajar 6_1 RHKD Fungsi Hasil Kali Dalam Jan 2023 (1).pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide proof exercise from the Fungsi Hasil Kali Dalam deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Sifat-sifat hasil kali titik (1)

Buktikan: $\mathbf{a}\cdot\mathbf{b} = \mathbf{b}\cdot\mathbf{a}$ untuk setiap $\mathbf{a}$ dan $\mathbf{b}$ vektor di $\mathbb{R}^{n}$

## Hint

Write both sides as sums of products of components and use the commutativity of multiplication in $\mathbb{R}$.

## Solution

Let $\mathbf{a} = (a_1, \dots, a_n)$ and $\mathbf{b} = (b_1, \dots, b_n)$ in $\mathbb{R}^n$. By definition,
$$\mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2 + \dots + a_nb_n.$$
Since multiplication of real numbers is commutative, $a_ib_i = b_ia_i$ for every $i$, so
$$\mathbf{a}\cdot\mathbf{b} = b_1a_1 + b_2a_2 + \dots + b_na_n = \mathbf{b}\cdot\mathbf{a}.$$
This property is called symmetry, the analogue of commutativity.
