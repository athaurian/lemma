---
id: "alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Hasil Kali Titik dan Proyeksi Ortogonal (Materi Ajar 4_2, Jan 2023)"
paper_slug: "alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1"
question_number: 11
question_label: "Latihan 4: 7-8"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/14_Materi Ajar 4_2 Hasil Kali Titik Januari 2023 (1).pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Hasil Kali Titik deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 4 (lanjutan):

7. Diberikan $\mathbf{v} = (4, 6, 1)$ dan $\mathbf{u} = (0, 0, 0)$. Tentukan $\mathbf{v}\cdot\mathbf{v}$ dan $\mathbf{u}\cdot\mathbf{u}$
8. Diberikan $\mathbf{v} = (a, b, c)$

   a. tentukan $\mathbf{v}\cdot\mathbf{v}$

   b. kapan $\mathbf{v}\cdot\mathbf{v} = 0$

## Hint

Every vector dotted with itself gives a sum of squares, $\mathbf{v}\cdot\mathbf{v} = v_1^2 + v_2^2 + v_3^2$, which can never be negative.

## Solution

7. $\mathbf{v}\cdot\mathbf{v} = 4^2 + 6^2 + 1^2 = 16 + 36 + 1 = 53$ and $\mathbf{u}\cdot\mathbf{u} = 0^2 + 0^2 + 0^2 = 0$.
8. a. $\mathbf{v}\cdot\mathbf{v} = a^2 + b^2 + c^2$.

   b. A sum of squares is $0$ only when every square is $0$, that is when $a = b = c = 0$, which means $\mathbf{v} = \mathbf{0}$. This is the property the slide lists as "v.v = v v = 0, hanya jika v = 0".
