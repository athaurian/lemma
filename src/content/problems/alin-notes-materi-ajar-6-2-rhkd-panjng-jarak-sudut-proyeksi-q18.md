---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 18
question_label: "Contoh 3.3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 34)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the lecture notes. No rubric or answer key file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diberikan dua vektor di $R^4$ yang saling ortogonal:
$$\mathbf{u} = (0,1,0,0), \qquad \mathbf{v} = (1,0,1,2).$$
Hitunglah $\|\mathbf{u}+\mathbf{v}\|^2$, $\|\mathbf{u}\|^2$, $\|\mathbf{v}\|^2$ dan tunjukkan bahwa
$$\|\mathbf{u}+\mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2.$$

## Hint

First add the vectors, then compute each squared norm as the dot product of the vector with itself. The last equality is the Pythagorean theorem, which needs $\langle\mathbf{u},\mathbf{v}\rangle = 0$.

## Solution

$$\mathbf{u}+\mathbf{v} = (1,1,1,2),$$
so
$$\|\mathbf{u}+\mathbf{v}\|^2 = \langle(1,1,1,2),(1,1,1,2)\rangle = 1 + 1 + 1 + 4 = 7.$$
Separately,
$$\|\mathbf{u}\|^2 = 0 + 1 + 0 + 0 = 1, \qquad \|\mathbf{v}\|^2 = 1 + 0 + 1 + 4 = 6.$$
Indeed $\|\mathbf{u}+\mathbf{v}\|^2 = 7 = 1 + 6 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2$, consistent with the general Pythagorean theorem for orthogonal vectors. The two vectors are orthogonal because
$$\langle\mathbf{u},\mathbf{v}\rangle = 0\cdot 1 + 1\cdot 0 + 0\cdot 1 + 0\cdot 2 = 0.$$
