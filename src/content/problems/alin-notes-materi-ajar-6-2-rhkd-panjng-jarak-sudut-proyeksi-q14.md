---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 14
question_label: "Latihan 3.1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 29)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The answer 1/3 is printed on the same slide. No rubric file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diberikan $\mathbf{u} = (0, 1, 0)$, $\mathbf{v} = (2, 1, 2)$ di ruang Euclid:
$$\langle\mathbf{u}, \mathbf{v}\rangle = u_1v_1 + u_2v_2 + u_3v_3.$$
Tentukan cosinus sudut antara $\mathbf{u}$ dan $\mathbf{v}$.

## Hint

Use $\cos\alpha = \dfrac{\langle\mathbf{u},\mathbf{v}\rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|}$ with $\|\mathbf{u}\| = \sqrt{\langle\mathbf{u},\mathbf{u}\rangle}$.

## Solution

$$\langle\mathbf{u},\mathbf{v}\rangle = 0\cdot 2 + 1\cdot 1 + 0\cdot 2 = 1,$$
$$\|\mathbf{u}\| = \sqrt{0^2+1^2+0^2} = 1, \qquad \|\mathbf{v}\| = \sqrt{2^2+1^2+2^2} = \sqrt{9} = 3.$$
Hence
$$\cos\alpha = \frac{\langle\mathbf{u},\mathbf{v}\rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} = \frac{1}{1\cdot 3} = \frac{1}{3}.$$
