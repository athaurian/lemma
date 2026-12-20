---
id: "alin-worksheet-npc-asistensi-7-aljabar-linear-q01"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 7 Aljabar Linear"
paper_slug: "alin-asistensi-7-2025"
question_number: 1
question_label: "Slide 2"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 7 Aljabar Linear.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "True/False slide. The deck's answer slide (p. 3) states True."
  - "Academic year and term are not printed on the slides. They come from the archive folder 'Asistensi 2025／2026 Ganjil' and the printed date 6 November 2025."
---

## Problem

Jarak antara $a$ ke $b$ $= D(a,b) = |a-b| = |b-a|$

## Hint

Write the distance as the norm of a difference and recall how the norm treats a sign change.

## Solution

True. In an inner product space the distance between two vectors is the norm of their difference, $D(a,b) = \|a-b\|$. Since $b-a = -(a-b)$ and $\|v\| = \|-v\|$ for every vector $v$,

$$D(a,b) = \|a-b\| = \|-(b-a)\| = \|b-a\| = D(b,a).$$

For the Euclidean norm this is the plain fact $|x| = |-x|$ applied coordinatewise. The two arguments can also be swapped inside the norm because $\langle a-b, a-b \rangle = \langle b-a, b-a \rangle$, which follows from symmetry of the inner product.