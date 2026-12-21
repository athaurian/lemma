---
id: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Fungsi Hasil Kali Dalam (Materi Ajar 6_1, Jan 2023)"
paper_slug: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1"
question_number: 10
question_label: "Panjang vektor, sudut antara dua vektor"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/20_Materi Ajar 6_1 RHKD Fungsi Hasil Kali Dalam Jan 2023 (1).pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide activity from the Fungsi Hasil Kali Dalam deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Panjang vektor, sudut antara dua vektor

Tentukan rumus untuk menghitung

- panjang vektor
- sudut antara dua vektor $\mathbf{a}$ dan $\mathbf{b}$
- jarak antara vektor $\mathbf{a}$ dan $\mathbf{b}$
- proyeksi orthogonal vektor $\mathbf{a}$ pada vektor $\mathbf{b}$

Nyatakan semua rumus di atas dalam hasil kali titik.

## Hint

All four quantities come from the dot product: length from $\mathbf{a}\cdot\mathbf{a}$, angle from the cosine formula, distance from the length of a difference, and projection from the component of $\mathbf{a}$ along $\mathbf{b}$.

## Solution

- Length (norm): $\lVert \mathbf{a} \rVert = \sqrt{\mathbf{a}\cdot\mathbf{a}}$.
- Angle between $\mathbf{a}$ and $\mathbf{b}$, both nonzero: $\cos\theta = \dfrac{\mathbf{a}\cdot\mathbf{b}}{\lVert \mathbf{a} \rVert\,\lVert \mathbf{b} \rVert}$, that is, $\theta = \arccos\left(\dfrac{\mathbf{a}\cdot\mathbf{b}}{\sqrt{(\mathbf{a}\cdot\mathbf{a})(\mathbf{b}\cdot\mathbf{b})}}\right)$.
- Distance between $\mathbf{a}$ and $\mathbf{b}$: $d(\mathbf{a},\mathbf{b}) = \lVert \mathbf{a}-\mathbf{b} \rVert = \sqrt{(\mathbf{a}-\mathbf{b})\cdot(\mathbf{a}-\mathbf{b})}$.
- Orthogonal projection of $\mathbf{a}$ on $\mathbf{b}$, for $\mathbf{b} \neq \mathbf{0}$: $\operatorname{proj}_{\mathbf{b}}\mathbf{a} = \dfrac{\mathbf{a}\cdot\mathbf{b}}{\mathbf{b}\cdot\mathbf{b}}\,\mathbf{b}$.

The component of $\mathbf{a}$ perpendicular to $\mathbf{b}$ is the remainder $\mathbf{a} - \operatorname{proj}_{\mathbf{b}}\mathbf{a}$.
