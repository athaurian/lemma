---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 1
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the lecture notes. No rubric or answer key file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 1:

(a) $\mathbf{u} = (2, 3, 1)$ di ruang Euclid $R^3$. Hitunglah $\|\mathbf{u}\|$.

(b) $\mathbf{u} = (2, 3, 1)$ di $R^3$ dengan hasil kali dalam berbobot, bobot $2, 1, 1$ berturut-turut. Hitunglah $\|\mathbf{u}\|$.

## Hint

Use $\|\mathbf{u}\| = \sqrt{\langle\mathbf{u}, \mathbf{u}\rangle}$. In the Euclidean space the inner product is the dot product, while in the weighted space it is $\langle\mathbf{u}, \mathbf{u}\rangle = 2u_1^2 + 1u_2^2 + 1u_3^2$.

## Solution

(a) With the Euclidean dot product,
$$\|\mathbf{u}\| = \sqrt{\mathbf{u}\cdot\mathbf{u}} = \sqrt{2^2 + 3^2 + 1^2} = \sqrt{4 + 9 + 1} = \sqrt{14}.$$

(b) With the weighted inner product,
$$\|\mathbf{u}\| = \sqrt{2\cdot 2^2 + 1\cdot 3^2 + 1\cdot 1^2} = \sqrt{8 + 9 + 1} = \sqrt{18} = 3\sqrt{2}.$$
