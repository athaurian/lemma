---
id: "alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Hasil Kali Titik dan Proyeksi Ortogonal (Materi Ajar 4_2, Jan 2023)"
paper_slug: "alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1"
question_number: 8
question_label: "Latihan 4: 1-2"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/14_Materi Ajar 4_2 Hasil Kali Titik Januari 2023 (1).pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Hasil Kali Titik deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 4: sifat-sifat hasil kali titik

1. Diberikan $\mathbf{u} = (5,3)$, dan $\mathbf{v} = (4,6)$. Tentukan $\mathbf{u}\cdot\mathbf{v}$ dan $\mathbf{v}\cdot\mathbf{u}$. Apa kesimpulanmu?
2. Diberikan $\mathbf{u} = (a, b)$, dan $\mathbf{v} = (c, d)$. Hitunglah $\mathbf{u}\cdot\mathbf{v}$ dan $\mathbf{v}\cdot\mathbf{u}$. Apa kesimpulanmu?

## Hint

Compute both products with $\mathbf{u}\cdot\mathbf{v} = u_1v_1 + u_2v_2$ and compare the two results.

## Solution

1. $\mathbf{u}\cdot\mathbf{v} = 5\cdot 4 + 3\cdot 6 = 20 + 18 = 38$ and $\mathbf{v}\cdot\mathbf{u} = 4\cdot 5 + 6\cdot 3 = 20 + 18 = 38$. The two products are equal.
2. $\mathbf{u}\cdot\mathbf{v} = ac + bd$ and $\mathbf{v}\cdot\mathbf{u} = ca + db = ac + bd$. Again the two products are equal.

Kesimpulan: the dot product is symmetric, $\mathbf{u}\cdot\mathbf{v} = \mathbf{v}\cdot\mathbf{u}$, as the slide states ("Perkalian titik memenuhi sifat simetri, yaitu u.v = v.u").
