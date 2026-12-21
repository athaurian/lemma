---
id: "alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Hasil Kali Titik dan Proyeksi Ortogonal (Materi Ajar 4_2, Jan 2023)"
paper_slug: "alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1"
question_number: 1
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/14_Materi Ajar 4_2 Hasil Kali Titik Januari 2023 (1).pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Hasil Kali Titik deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 1:

1. Hitunglah $\mathbf{a}\cdot\mathbf{b}$ jika
   - $\mathbf{a} = \mathbf{0}$
   - $\mathbf{a} = (1, 0)$ dan $\mathbf{b} = (0, 5)$
   - $\mathbf{a} = (-1, 1)$ dan $\mathbf{b} = (5, 5)$
2. Kapan $\mathbf{u}\cdot\mathbf{v} = 0$?
3. Apa kesimpulan Anda?

## Hint

Compute each product componentwise with $\mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2$, then compare each result with the angle between the two vectors.

## Solution

Using $\mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2$:

1. Compute each product with $\mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2$.
   - $\mathbf{a} = \mathbf{0}$: $\mathbf{0}\cdot\mathbf{b} = 0\cdot b_1 + 0\cdot b_2 = 0$.
   - $\mathbf{a} = (1, 0)$, $\mathbf{b} = (0, 5)$: $1\cdot 0 + 0\cdot 5 = 0$.
   - $\mathbf{a} = (-1, 1)$, $\mathbf{b} = (5, 5)$: $(-1)\cdot 5 + 1\cdot 5 = -5 + 5 = 0$.
2. $\mathbf{u}\cdot\mathbf{v} = |\mathbf{u}|\,|\mathbf{v}|\cos\alpha$ is $0$ when $\mathbf{u} = \mathbf{0}$ or $\mathbf{v} = \mathbf{0}$, or when both are nonzero and $\cos\alpha = 0$. The last case means $\mathbf{u}$ and $\mathbf{v}$ are perpendicular ($\alpha = 90^\circ$).
3. The dot product can be $0$ even when neither vector is zero, and then the vectors are perpendicular. Above, one pair has a zero vector, while $(1, 0)\perp(0, 5)$ and $(-1, 1)\perp(5, 5)$.

The slide reaches the same conclusion: the dot product of two vectors can be $0$ even when neither vector is the zero vector, and then the two vectors are perpendicular.
