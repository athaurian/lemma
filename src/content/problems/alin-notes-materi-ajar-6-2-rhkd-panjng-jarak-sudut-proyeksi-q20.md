---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 20
question_label: "Contoh 3.5"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the lecture notes. No rubric or answer key file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diberikan
$$S = \{(1, 1, 1), (-1, 1, 1)\}.$$
Tentukan apakah $S$ ortogonal:

(a) di ruang Euclid $R^3$

(b) di ruang hasil kali dalam $R^3$ dengan hasil kali dalam
$$\langle\mathbf{a},\mathbf{b}\rangle = 2a_1b_1 + a_2b_2 + a_3b_3.$$

## Hint

A set of two vectors is orthogonal exactly when the inner product of the two vectors is zero. Compute $\langle(1,1,1),(-1,1,1)\rangle$ separately for each inner product.

## Solution

(a) With the Euclidean dot product,
$$\langle(1,1,1),(-1,1,1)\rangle = 1\cdot(-1) + 1\cdot 1 + 1\cdot 1 = -1 + 1 + 1 = 1 \neq 0.$$
So $S$ tidak ortogonal di ruang Euclid $R^3$.

(b) With the weighted inner product,
$$\langle(1,1,1),(-1,1,1)\rangle = 2\cdot 1\cdot(-1) + 1\cdot 1 + 1\cdot 1 = -2 + 1 + 1 = 0.$$
So $S$ ortogonal di ruang hasil kali dalam tersebut.
