---
id: "alin-notes-materi-ajar-4-2-hasil-kali-titik-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 4.2 Hasil Kali Titik"
paper_slug: "alin-notes-materi-ajar-4-2-hasil-kali-titik"
question_number: 10
question_label: "Latihan 4: 4-5"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-2-hasil-kali-titik-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_2 Hasil Kali Titik.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Hasil Kali Titik deck. No rubric or answer key exists."
  - "The slide numbering skips item 3, which never appears in the deck."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 4 (lanjutan):

4. Diberikan $\mathbf{u} = (5, 3)$, $\mathbf{v} = (4, 6)$, dan skalar $k = 4$. Hitunglah $(k\mathbf{u})\cdot\mathbf{v}$ dan $k(\mathbf{u}\cdot\mathbf{v})$. Apa kesimpulanmu?
5. Diberikan $\mathbf{u} = (a, b)$, $\mathbf{v} = (c, d)$, dan skalar $k$. Tentukan $(k\mathbf{u})\cdot\mathbf{v}$ dan $k(\mathbf{u}\cdot\mathbf{v})$. Apa kesimpulanmu?

## Hint

Scale one vector first, then take the dot product, and compare with scaling the product afterwards.

## Solution

4. $k\mathbf{u} = 4(5, 3) = (20, 12)$, so $(k\mathbf{u})\cdot\mathbf{v} = 20\cdot 4 + 12\cdot 6 = 80 + 72 = 152$. On the other hand $\mathbf{u}\cdot\mathbf{v} = 38$, so $k(\mathbf{u}\cdot\mathbf{v}) = 4\cdot 38 = 152$. The two values are equal.
5. $(k\mathbf{u})\cdot\mathbf{v} = (ka)c + (kb)d = k(ac + bd) = k(\mathbf{u}\cdot\mathbf{v})$.

Kesimpulan: $(k\mathbf{u})\cdot\mathbf{v} = k(\mathbf{u}\cdot\mathbf{v})$, as the slide states ("Perkalian titik memenuhi sifat (ku).v = k(u.v)").
