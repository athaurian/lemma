---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 6
question_label: "Contoh 2.3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the lecture notes. No rubric or answer key file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

$\mathbf{a} = p(x) = x^2 + 1$ di $P^3$ dengan hasil kali dalam
$$\langle p, q\rangle = 2a_0b_0 + 2a_1b_1 + a_2b_2 + a_3b_3$$
untuk setiap $p, q$ vektor di $P^3$. Tentukan panjang $\mathbf{a}$.

## Hint

The coefficients of $p$ are $(1, 0, 1, 0)$. Square the weights into the diagonal terms and use $\|p\| = \sqrt{\langle p, p\rangle}$.

## Solution

With $p(x) = 1 + 0x + 1x^2 + 0x^3$,
$$\langle p, p\rangle = 2\cdot 1 + 2\cdot 0 + 1\cdot 1 + 1\cdot 0 = 3,$$
so
$$\|p\| = \sqrt{3}.$$
