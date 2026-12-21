---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 5
question_label: "Sifat-sifat hasil kali titik (1)"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 14)"
rubric_files: []
has_diagram: false
---

## Problem

Buktikan: $\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$ untuk setiap $\mathbf{a}$ dan $\mathbf{b}$ vektor di $R^n$.

## Hint

Write both sides in coordinates and use the fact that multiplication of real numbers is commutative.

## Solution

Let $\mathbf{a} = (a_1, \dots, a_n)$ and $\mathbf{b} = (b_1, \dots, b_n)$ be vectors in $R^n$. By definition,

$$\mathbf{a} \cdot \mathbf{b} = \sum_{i=1}^{n} a_ib_i.$$

For each index $i$, the factors are real numbers, so $a_ib_i = b_ia_i$. Hence

$$\sum_{i=1}^{n} a_ib_i = \sum_{i=1}^{n} b_ia_i = \mathbf{b} \cdot \mathbf{a}.$$

This proves the symmetry property. A few examples in $R^2$ and $R^3$ illustrate it, but the argument above is what establishes it for every $n$ and every pair of vectors.
