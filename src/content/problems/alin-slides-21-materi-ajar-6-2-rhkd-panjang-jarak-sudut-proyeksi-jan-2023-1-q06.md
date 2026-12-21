---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 6
question_label: "Latihan 2.1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The answer slide (p. 13) prints the three lengths, so the values are cross-checked rather than invented."
  - "Lecture slide exercise from the Panjang, Jarak, Sudut, Proyeksi deck. No official rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 2.1

Berapakah panjang $\mathbf{a} = (1, 1)$?

- Apakah panjangnya $\sqrt{2}$?
- Jika hasil kali dalamnya didefinisikan $\langle \mathbf{a}, \mathbf{b} \rangle = 2a_1b_1 + a_2b_2$ berapa panjang $\mathbf{a}$?
- Jika hasil kali dalamnya didefinisikan $\langle \mathbf{a}, \mathbf{b} \rangle = 20a_1b_1 + 10a_2b_2$ berapa panjang $\mathbf{a}$?

## Hint

Compute $\sqrt{\langle \mathbf{a}, \mathbf{a} \rangle}$ once per inner product. The first question refers to the Euclidean dot product.

## Solution

- Euclidean: $\lVert \mathbf{a} \rVert = \sqrt{1^2+1^2} = \sqrt{2}$, so the answer to the first question is yes.
- With $\langle \mathbf{a}, \mathbf{b} \rangle = 2a_1b_1 + a_2b_2$: $\langle \mathbf{a}, \mathbf{a} \rangle = 2\cdot 1 + 1 = 3$, so $\lVert \mathbf{a} \rVert = \sqrt{3}$.
- With $\langle \mathbf{a}, \mathbf{b} \rangle = 20a_1b_1 + 10a_2b_2$: $\langle \mathbf{a}, \mathbf{a} \rangle = 20 + 10 = 30$, so $\lVert \mathbf{a} \rVert = \sqrt{30}$.

These match the answer slide: $\sqrt{2}$ in the Euclidean space, then $\sqrt{3}$ and $\sqrt{30}$ for the two weighted inner products.
