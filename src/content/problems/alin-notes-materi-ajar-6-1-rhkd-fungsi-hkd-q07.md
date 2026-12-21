---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 7
question_label: "Sifat hasil kali titik di Rn (3)"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 16)"
rubric_files: []
has_diagram: false
---

## Problem

Buktikan $\mathbf{a} \cdot (\mathbf{b} + \mathbf{c}) = \mathbf{a} \cdot \mathbf{b} + \mathbf{a} \cdot \mathbf{c}$ untuk setiap $\mathbf{a}$, $\mathbf{b}$ dan $\mathbf{c}$ elemen $R^n$.

## Hint

Expand the left side coordinate by coordinate and distribute each $a_i$ over the sum $b_i + c_i$.

## Solution

Let $\mathbf{a} = (a_1, \dots, a_n)$, $\mathbf{b} = (b_1, \dots, b_n)$ and $\mathbf{c} = (c_1, \dots, c_n)$ in $R^n$. Since $\mathbf{b} + \mathbf{c} = (b_1 + c_1, \dots, b_n + c_n)$,

$$\mathbf{a} \cdot (\mathbf{b} + \mathbf{c}) = \sum_{i=1}^{n} a_i(b_i + c_i) = \sum_{i=1}^{n} (a_ib_i + a_ic_i).$$

The sum splits into two sums, so

$$\sum_{i=1}^{n} (a_ib_i + a_ic_i) = \sum_{i=1}^{n} a_ib_i + \sum_{i=1}^{n} a_ic_i = \mathbf{a} \cdot \mathbf{b} + \mathbf{a} \cdot \mathbf{c}.$$

This is the additivity property. Examples with concrete vectors only illustrate the identity, while the coordinate computation proves it for all vectors in $R^n$.
