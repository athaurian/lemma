---
id: "alin-notes-materi-ajar-4-2-hasil-kali-titik-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 4.2 Hasil Kali Titik"
paper_slug: "alin-notes-materi-ajar-4-2-hasil-kali-titik"
question_number: 8
question_label: "Latihan (p. 14)"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-2-hasil-kali-titik-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_2 Hasil Kali Titik.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide is a photo of a projected page with handwritten annotations. The printed text is legible at 300 dpi, and the handwritten answers are reproduced in the solution."
  - "No rubric or answer key exists beyond the handwritten annotations."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan

Gambarkan $(2, 1, 3)$ dan $(-3, 0, 2)$. Hitung $\mathbf{a}\cdot\mathbf{b}$ dan $\mathbf{b}\cdot\mathbf{a}$

Secara umum,

1. Apakah $\mathbf{a}\cdot\mathbf{b} = \mathbf{b}\cdot\mathbf{a}$?
2. Apakah $(\mathbf{a}\cdot\mathbf{b})\cdot\mathbf{c} = \mathbf{a}\cdot(\mathbf{b}\cdot\mathbf{c})$?

## Hint

Use $\mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3$. For question 2, note what kind of object each side is: a scalar times a vector, and which vector.

## Solution

With $\mathbf{a} = (2, 1, 3)$ and $\mathbf{b} = (-3, 0, 2)$:
$$\mathbf{a}\cdot\mathbf{b} = 2(-3) + 1\cdot 0 + 3\cdot 2 = -6 + 0 + 6 = 0,$$
$$\mathbf{b}\cdot\mathbf{a} = (-3)2 + 0\cdot 1 + 2\cdot 3 = -6 + 0 + 6 = 0.$$
Both products are $0$, so the two vectors are perpendicular (the handwritten note on the slide records $\mathbf{a}\perp\mathbf{b}\iff\mathbf{a}\cdot\mathbf{b} = 0$). To sketch them, draw the axes of $\mathbb{R}^3$ and the arrows from the origin to $(2, 1, 3)$ and to $(-3, 0, 2)$.

1. Yes, $\mathbf{a}\cdot\mathbf{b} = \mathbf{b}\cdot\mathbf{a}$, since
   $$a_1b_1 + a_2b_2 + a_3b_3 = b_1a_1 + b_2a_2 + b_3a_3.$$
   The handwritten answer on the slide confirms the equality: $a\cdot b = a_1b_1+a_2b_2 = b_1a_1+b_2a_2 = \bar{b}\cdot\bar{a}$.
2. No, not in general: the left side is the scalar $\mathbf{a}\cdot\mathbf{b}$ times the vector $\mathbf{c}$, the right side is the scalar $\mathbf{b}\cdot\mathbf{c}$ times the vector $\mathbf{a}$. With $\mathbf{a} = (2, 1, 3)$, $\mathbf{b} = (-3, 0, 2)$, $\mathbf{c} = (0, 0, 1)$:
   $$(\mathbf{a}\cdot\mathbf{b})\,\mathbf{c} = 0\cdot\mathbf{c} = (0, 0, 0), \qquad \mathbf{a}\,(\mathbf{b}\cdot\mathbf{c}) = 2\cdot\mathbf{a} = (4, 2, 6).$$
   The two results differ.
