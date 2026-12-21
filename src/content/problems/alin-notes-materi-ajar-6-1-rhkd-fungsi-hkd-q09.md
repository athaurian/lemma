---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 9
question_label: "Panjang vektor, sudut antara dua vektor"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 20)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan rumus untuk menghitung
- panjang vektor
- sudut antara dua vektor $\mathbf{a}$ dan $\mathbf{b}$
- jarak antara vektor $\mathbf{a}$ dan $\mathbf{b}$
- proyeksi orthogonal vektor $\mathbf{a}$ pada vektor $\mathbf{b}$

Nyatakan semua rumus di atas dalam hasil kali titik.

## Hint

Length comes from a vector dotted with itself. Angle comes from solving the geometric definition for the cosine. Distance is the length of a difference, and projection is the component of $\mathbf{a}$ along $\mathbf{b}$ times the unit direction of $\mathbf{b}$.

## Solution

Let $\mathbf{a}$ and $\mathbf{b}$ be vectors in $\mathbb{R}^n$.

- Length: $\|\mathbf{a}\| = \sqrt{\mathbf{a} \cdot \mathbf{a}}$.
- Angle $\theta$ between $\mathbf{a}$ and $\mathbf{b}$: from $\mathbf{a} \cdot \mathbf{b} = \|\mathbf{a}\|\,\|\mathbf{b}\|\cos\theta$.
  $$\cos\theta = \frac{\mathbf{a} \cdot \mathbf{b}}{\|\mathbf{a}\|\,\|\mathbf{b}\|} = \frac{\mathbf{a} \cdot \mathbf{b}}{\sqrt{(\mathbf{a} \cdot \mathbf{a})(\mathbf{b} \cdot \mathbf{b})}}.$$
- Distance between $\mathbf{a}$ and $\mathbf{b}$: $d(\mathbf{a}, \mathbf{b}) = \|\mathbf{a} - \mathbf{b}\| = \sqrt{(\mathbf{a} - \mathbf{b}) \cdot (\mathbf{a} - \mathbf{b})}$.
- Orthogonal projection of $\mathbf{a}$ onto $\mathbf{b}$ (with $\mathbf{b} \neq \mathbf{0}$):
  $$\operatorname{proj}_{\mathbf{b}} \mathbf{a} = \frac{\mathbf{a} \cdot \mathbf{b}}{\mathbf{b} \cdot \mathbf{b}}\,\mathbf{b}.$$

The projection formula is correct because the residual is orthogonal to $\mathbf{b}$:

$$\left(\mathbf{a} - \frac{\mathbf{a} \cdot \mathbf{b}}{\mathbf{b} \cdot \mathbf{b}}\mathbf{b}\right) \cdot \mathbf{b} = \mathbf{a} \cdot \mathbf{b} - \frac{\mathbf{a} \cdot \mathbf{b}}{\mathbf{b} \cdot \mathbf{b}}(\mathbf{b} \cdot \mathbf{b}) = 0.$$

If $\mathbf{b} = \mathbf{0}$ the projection is not defined, since there is no direction to project onto.
