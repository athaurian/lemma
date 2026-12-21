---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 9
question_label: "Contoh"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 36)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh: determinan matriks 2x2

$$A_2=\begin{bmatrix}1&3\\3&2\end{bmatrix}$$

Tentukan semua hasil kali elementer beserta tandanya, lalu hitung $\det(A_2)$ dengan definisi determinan secara kombinatorik.

## Hint

List the $2!=2$ elementary products, read the column permutation of each, count its inversions to get the sign, then add the signed products.

## Solution

The elementary products take one entry from each row and each column, so the column permutations of $1,2$ are $(1,2)$ and $(2,1)$:

| Elementary product | Column index combination | Transpositions of $1,2$ | Permutation parity | Sign |
| --- | --- | --- | --- | --- |
| $a_{11}a_{22}=1\cdot2=2$ | $1,2$ | 0 | genap | $+$ |
| $a_{12}a_{21}=3\cdot3=9$ | $2,1$ | 1 | ganjil | $-$ |

Adding the signed elementary products gives

$$\det(A_2)=2-9=-7,$$

which agrees with $1\cdot2-3\cdot3=-7$.
