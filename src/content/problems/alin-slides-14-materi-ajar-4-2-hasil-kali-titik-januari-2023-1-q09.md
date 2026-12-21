---
id: "alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Hasil Kali Titik dan Proyeksi Ortogonal (Materi Ajar 4_2, Jan 2023)"
paper_slug: "alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1"
question_number: 9
question_label: "Latihan 4: 4-5"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/14_Materi Ajar 4_2 Hasil Kali Titik Januari 2023 (1).pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Hasil Kali Titik deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 4 (lanjutan):

4. Diberikan $\mathbf{u} = (5, 3)$, $\mathbf{v} = (4, 6)$, dan skalar $k = 4$. Hitunglah $(k\mathbf{u})\cdot\mathbf{v}$ dan $k(\mathbf{u}\cdot\mathbf{v})$. Apa kesimpulanmu?
5. Diberikan $\mathbf{u} = (a, b)$, $\mathbf{v} = (c, d)$, dan skalar $k$. Tentukan $(k\mathbf{u})\cdot\mathbf{v}$ dan $k(\mathbf{u}\cdot\mathbf{v})$. Apa kesimpulanmu?

## Hint

Scale one vector first, then take the dot product, and compare with scaling the product afterwards.

## Solution

4. Compute $k\mathbf{u} = 4(5, 3) = (20, 12)$, and $(k\mathbf{u})\cdot\mathbf{v} = 20\cdot 4 + 12\cdot 6 = 80 + 72 = 152$. Separately $\mathbf{u}\cdot\mathbf{v} = 38$ and $k(\mathbf{u}\cdot\mathbf{v}) = 4\cdot 38 = 152$, the same value.
5. $(k\mathbf{u})\cdot\mathbf{v} = (ka)c + (kb)d = k(ac + bd) = k(\mathbf{u}\cdot\mathbf{v})$.

Kesimpulan: $(k\mathbf{u})\cdot\mathbf{v} = k(\mathbf{u}\cdot\mathbf{v})$, as the slide states ("Perkalian titik memenuhi sifat (ku).v = k(u.v)").
