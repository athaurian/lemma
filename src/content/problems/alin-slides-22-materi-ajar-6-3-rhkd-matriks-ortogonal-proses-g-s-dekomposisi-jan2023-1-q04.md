---
id: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Matriks Ortogonal, Proses Gram-Schmidt, Dekomposisi QR (Materi Ajar 6_3, Jan 2023)"
paper_slug: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1"
question_number: 4
question_label: "Contoh 11"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/22_Materi Ajar 6_3 RHKD Matriks Ortogonal Proses G-S Dekomposisi Jan2023 (1).pdf (p. 9)"
rubric_files: []
references:
  - kind: example
    label: "Contoh 10"
    id: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q03"
has_diagram: false
audit_notes:
  - "Lecture slide example from the Ruang Hasil Kali Dalam (bagian 3) deck. No rubric or answer key exists."
---

## Problem

Tentukan panjang vektor $\mathbf{a} = (1, 1, 1)$.

## Hint

Use $\|\mathbf{a}\| = \sqrt{\mathbf{a}\cdot\mathbf{a}}$ directly, or use the coordinate vector $[\mathbf{a}]_B$ from Contoh 10 together with the fact that $B$ is orthonormal.

## Solution

Cara 1, with the dot product:

$$\|\mathbf{a}\| = \sqrt{\mathbf{a}\cdot\mathbf{a}} = \sqrt{1^2 + 1^2 + 1^2} = \sqrt{3}.$$

Cara 2, with the coordinate vector relative to the orthonormal basis $B$ from Contoh 10, $[\mathbf{a}]_B = \left(\sqrt{2}, \frac{\sqrt{6}}{3}, \frac{\sqrt{3}}{3}\right)$:

$$\|\mathbf{a}\| = \sqrt{u_1^2 + u_2^2 + u_3^2} = \sqrt{2 + \frac{6}{9} + \frac{3}{9}} = \sqrt{2 + \frac{2}{3} + \frac{1}{3}} = \sqrt{3}.$$

Both methods give $\|\mathbf{a}\| = \sqrt{3}$.
