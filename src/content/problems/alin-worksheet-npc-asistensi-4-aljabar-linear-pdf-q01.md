---
id: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf-q01"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 4 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf"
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
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 4 Aljabar Linear.pdf.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jarak antara $a$ ke $b$ = $D(a,b) = |a-b| = |b-a|$

True/False

## Hint

The distance is the length of the difference vector. Compare the length of $a-b$ with the length of $b-a$, which is the same vector with the opposite sign.

## Solution

**True.** Here $|v|$ denotes the length (norm) of a vector $v$, so $D(a,b) = |a-b|$ is the length of the difference vector. Since $b-a = -(a-b)$ and the length of a vector does not change when the vector is negated,
$$D(a,b) = |a-b| = |-(b-a)| = |b-a| = D(b,a).$$
So the distance is symmetric in its two arguments. As a concrete check, for $a = (1,2)$ and $b = (4,6)$ both $|a-b|$ and $|b-a|$ equal $\sqrt{9+16} = 5$.
