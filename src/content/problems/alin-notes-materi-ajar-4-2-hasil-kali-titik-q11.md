---
id: "alin-notes-materi-ajar-4-2-hasil-kali-titik-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 4.2 Hasil Kali Titik"
paper_slug: "alin-notes-materi-ajar-4-2-hasil-kali-titik"
question_number: 11
question_label: "Latihan 4: 5-6"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-2-hasil-kali-titik-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_2 Hasil Kali Titik.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Hasil Kali Titik deck. No rubric or answer key exists."
  - "The slide restarts the numbering at 5, so item 5 appears twice in the deck (p. 17 and p. 18), and item 3 never appears."
  - "The printed sentence \"Apakah u.(v+w) dan u.v + u.w?\" is incomplete, and it is transcribed as printed."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 4 (lanjutan):

5. Diberikan $\mathbf{u} = (5,3)$, $\mathbf{v} = (4,6)$, dan $\mathbf{w} = (4,7)$. Tentukan $\mathbf{u}\cdot(\mathbf{v}+\mathbf{w})$ dan $\mathbf{u}\cdot\mathbf{v} + \mathbf{u}\cdot\mathbf{w}$. Apakah $\mathbf{u}\cdot(\mathbf{v}+\mathbf{w})$ dan $\mathbf{u}\cdot\mathbf{v} + \mathbf{u}\cdot\mathbf{w}$?
6. Diberikan $\mathbf{u} = (a,b)$, $\mathbf{v} = (c,d)$, dan $\mathbf{w} = (e,f)$. Tentukan $\mathbf{u}\cdot(\mathbf{v}+\mathbf{w})$ dan $\mathbf{u}\cdot\mathbf{v} + \mathbf{u}\cdot\mathbf{w}$? Apa kesimpulanmu?

## Hint

Add the vectors first for the left-hand side, and compute the two dot products separately for the right-hand side.

## Solution

5. $\mathbf{v}+\mathbf{w} = (4,6)+(4,7) = (8,13)$, so $\mathbf{u}\cdot(\mathbf{v}+\mathbf{w}) = 5\cdot 8 + 3\cdot 13 = 40+39 = 79$. Separately $\mathbf{u}\cdot\mathbf{v} = 20+18 = 38$ and $\mathbf{u}\cdot\mathbf{w} = 20+21 = 41$, so $\mathbf{u}\cdot\mathbf{v}+\mathbf{u}\cdot\mathbf{w} = 38+41 = 79$. Both expressions give $79$, so they are equal.
6. $\mathbf{u}\cdot(\mathbf{v}+\mathbf{w}) = a(c+e) + b(d+f) = ac + ae + bd + bf$, and $\mathbf{u}\cdot\mathbf{v} + \mathbf{u}\cdot\mathbf{w} = (ac+bd) + (ae+bf)$, which is the same.

Kesimpulan: $\mathbf{u}\cdot(\mathbf{v}+\mathbf{w}) = \mathbf{u}\cdot\mathbf{v} + \mathbf{u}\cdot\mathbf{w}$, as the slide states ("Perkalian titik memenuhi sifat yaitu u.(v+w) = u.v + u.w").
