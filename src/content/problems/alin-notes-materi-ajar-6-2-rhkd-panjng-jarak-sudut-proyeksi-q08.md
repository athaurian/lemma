---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 8
question_label: "Latihan 2.1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The answers are on page 16 of the source. No rubric file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Berapakah panjang $\mathbf{a} = (1, 1)$?

- Apakah panjangnya $\sqrt{2}$?
- Jika hasil kali dalamnya didefinisikan $\langle\mathbf{a}, \mathbf{b}\rangle = 2a_1b_1 + a_2b_2$, berapa panjang $\mathbf{a}$?
- Jika hasil kali dalamnya didefinisikan $\langle\mathbf{a}, \mathbf{b}\rangle = 20a_1b_1 + 10a_2b_2$, berapa panjang $\mathbf{a}$?

## Hint

Compute $\|\mathbf{a}\| = \sqrt{\langle\mathbf{a}, \mathbf{a}\rangle}$ for each of the three inner products. The first one is the Euclidean dot product.

## Solution

For $\mathbf{a} = (1, 1)$:

- In the Euclidean space, $\langle\mathbf{a}, \mathbf{a}\rangle = 1^2 + 1^2 = 2$, so $\|\mathbf{a}\| = \sqrt{2}$. Yes, the length is $\sqrt{2}$.
- With $\langle\mathbf{a}, \mathbf{b}\rangle = 2a_1b_1 + a_2b_2$, $\langle\mathbf{a}, \mathbf{a}\rangle = 2\cdot 1 + 1 = 3$, so $\|\mathbf{a}\| = \sqrt{3}$.
- With $\langle\mathbf{a}, \mathbf{b}\rangle = 20a_1b_1 + 10a_2b_2$, $\langle\mathbf{a}, \mathbf{a}\rangle = 20\cdot 1 + 10 = 30$, so $\|\mathbf{a}\| = \sqrt{30}$.

The same vector has different lengths under different inner products.
