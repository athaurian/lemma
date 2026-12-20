---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-4 (Kelas A & B, RHKD)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd"
question_number: 8
question_label: "NO 08"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A & B (RHKD).pdf (pp. 15-16)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikan contoh hasil kali dalam di $P_3$

## Hint

Use the coefficients of the polynomial as coordinates and take a weighted dot product with positive weights.

## Solution

For $p(x) = a_0 + a_1x + a_2x^2 + a_3x^3$ and $q(x) = b_0 + b_1x + b_2x^2 + b_3x^3$, define
$$\langle p,q\rangle = a_0b_0 + 2a_1b_1 + 7a_2b_2 + 3a_3b_3.$$

This is an inner product.

- Symmetry: each term $w_ia_ib_i$ equals $w_ib_ia_i$.
- Additivity and homogeneity: the expression is linear in the coefficients of $p$, and likewise in those of $q$.
- Positivity: $\langle p,p\rangle = a_0^{2} + 2a_1^{2} + 7a_2^{2} + 3a_3^{2} \ge 0$, since all weights are positive. Equality forces $a_0 = a_1 = a_2 = a_3 = 0$, that is, $p = 0$.

It is the weighted dot product on the coefficient vectors $(a_0,a_1,a_2,a_3)$ with weights $1,2,7,3$.
