---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 6
question_label: "Sifat hasil kali titik di Rn (2)"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 15)"
rubric_files: []
has_diagram: false
---

## Problem

Buktikan $(k\mathbf{a}) \cdot \mathbf{b} = k(\mathbf{b} \cdot \mathbf{a})$ untuk setiap $\mathbf{a}$ dan $\mathbf{b}$ elemen $R^n$ dan $k$ bilangan real.

## Hint

Expand $(k\mathbf{a}) \cdot \mathbf{b}$ in coordinates, factor the scalar $k$ out of the sum, and use symmetry.

## Solution

Let $\mathbf{a} = (a_1, \dots, a_n)$ and $\mathbf{b} = (b_1, \dots, b_n)$ in $R^n$ and let $k \in R$. Then $k\mathbf{a} = (ka_1, \dots, ka_n)$, so

$$(k\mathbf{a}) \cdot \mathbf{b} = \sum_{i=1}^{n} (ka_i)b_i = \sum_{i=1}^{n} k(a_ib_i) = k\sum_{i=1}^{n} a_ib_i = k(\mathbf{a} \cdot \mathbf{b}).$$

By the symmetry property, $\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$. Therefore

$$(k\mathbf{a}) \cdot \mathbf{b} = k(\mathbf{b} \cdot \mathbf{a}).$$

This is the homogeneity property. Checking a couple of examples first, such as $k = 2$ with vectors in $R^2$, makes the identity plausible, but the coordinate computation proves it in general.
