---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 21
question_label: "Latihan: panjang vektor di P3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

Pada ruang hasil kali dalam $P^3$ dengan

$$\langle p, q \rangle = 4a_0b_0 + 2a_1b_1 + 7a_2b_2 + 3a_3b_3,$$

maka panjang $r = 1 + 2x + 4x^2 + 6x^3$ adalah .....

## Hint

The length is $\sqrt{\langle r, r \rangle}$. Read the coefficients of $r$ and substitute them into the weighted formula.

## Solution

The coefficients of $r$ are $a_0 = 1$, $a_1 = 2$, $a_2 = 4$, $a_3 = 6$. Then

$$\langle r, r \rangle = 4(1)^2 + 2(2)^2 + 7(4)^2 + 3(6)^2 = 4 + 8 + 112 + 108 = 232.$$

Therefore

$$\|r\| = \sqrt{232} = 2\sqrt{58} \approx 15{,}23.$$
