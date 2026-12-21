---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 2
question_label: "Latihan (p. 7)"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide is a photograph of a projected page. The handwritten answer is the square root of (4.1)^2 + (2.2)^2 + (4.7)^2 + (6.3)^2, which squares the weights and pairs them with the wrong coefficients. The correct value is 2 sqrt(58)."
  - "Academic year and term are not printed on the slides."
---

## Problem

Pada ruang hasil kali dalam $P^3$ dengan
$$\langle p, q\rangle = 4a_0b_0 + 2a_1b_1 + 7a_2b_2 + 3a_3b_3$$
maka panjang $r = 1 + 2x + 4x^2 + 6x^3$ adalah ......

## Hint

Write $r$ in the standard form $a_0 + a_1x + a_2x^2 + a_3x^3$, so $a_0 = 1$, $a_1 = 2$, $a_2 = 4$, $a_3 = 6$, and compute $\|r\| = \sqrt{\langle r, r\rangle}$.

## Solution

The coefficients of $r$ are $(a_0, a_1, a_2, a_3) = (1, 2, 4, 6)$, so
$$\langle r, r\rangle = 4\cdot 1^2 + 2\cdot 2^2 + 7\cdot 4^2 + 3\cdot 6^2 = 4 + 8 + 112 + 108 = 232.$$
Therefore
$$\|r\| = \sqrt{232} = \sqrt{4\cdot 58} = 2\sqrt{58} \approx 15.23.$$

The handwritten note on the slide computes $\sqrt{(4\cdot 1)^2 + (2\cdot 2)^2 + (4\cdot 7)^2 + (6\cdot 3)^2} = \sqrt{1140}$, which squares the weights instead of multiplying each weight by the square of its coefficient. The correct answer is $2\sqrt{58}$.
