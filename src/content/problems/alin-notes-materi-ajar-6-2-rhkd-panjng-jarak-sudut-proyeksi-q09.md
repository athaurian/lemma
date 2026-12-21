---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 9
question_label: "Contoh 2.5"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the lecture notes. No rubric or answer key file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Berdasarkan definisi hasil kali dalam di $P^3$:
$$\langle p, q\rangle = a_0b_0 + a_1b_1 + a_2b_2 + a_3b_3,$$
dengan
$$p = a_0 + a_1x + a_2x^2 + a_3x^3, \qquad q = b_0 + b_1x + b_2x^2 + b_3x^3.$$

Berapa jarak dari $p$ ke $q$ dengan $p = 2 + x + x^3$ dan $q = 1 + 3x + x^2$?

## Hint

First compute the difference $p - q$ coefficient by coefficient, then $d(p, q) = \|p - q\| = \sqrt{\langle p - q, p - q\rangle}$.

## Solution

Subtracting coefficients,
$$p - q = (2 - 1) + (1 - 3)x + (0 - 1)x^2 + (1 - 0)x^3 = 1 - 2x - x^2 + x^3.$$

With the coefficient inner product,
$$\langle p - q, p - q\rangle = 1^2 + (-2)^2 + (-1)^2 + 1^2 = 1 + 4 + 1 + 1 = 7,$$
so
$$d(p, q) = \|p - q\| = \sqrt{7}.$$
