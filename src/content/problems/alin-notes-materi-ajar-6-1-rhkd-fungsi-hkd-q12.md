---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 12
question_label: "Latihan 2: apakah hkt berbobot"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 35)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 2: apakah hkt berbobot

1. $\langle \mathbf{a}, \mathbf{b} \rangle = 2a_1b_1 + 3a_2b_2 + 4a_3b_3$
2. $\langle \mathbf{a}, \mathbf{b} \rangle = a_1b_1 + a_2b_2 + a_3b_3$

## Hint

A weighted product $\langle \mathbf{a}, \mathbf{b} \rangle = \sum w_ia_ib_i$ is an inner product exactly when every weight $w_i$ is positive.

## Solution

Both are inner products.

1. The weights are $2, 3, 4$, all positive. Symmetry, additivity and homogeneity follow by expanding the three terms, as in the general weighted case. For positivity, $\langle \mathbf{v}, \mathbf{v} \rangle = 2v_1^2 + 3v_2^2 + 4v_3^2 \ge 0$, and it is $0$ only when $v_1 = v_2 = v_3 = 0$.
2. The weights are $1, 1, 1$, all positive, so this is the ordinary dot product. It satisfies the four axioms: $\mathbf{v} \cdot \mathbf{v} = v_1^2 + v_2^2 + v_3^2 \ge 0$, with equality only for $\mathbf{v} = \mathbf{0}$.

In both cases the answer is yes.
