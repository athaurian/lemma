---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 10
question_label: "Determinan matriks 3x3"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

Determinan matriks 3x3

$$A=\begin{bmatrix}3&0&0\\1&2&0\\4&4&5\end{bmatrix}$$

Tentukan $\det(A)$ dengan definisi determinan secara kombinatorik, yaitu melalui semua hasil kali elementer beserta tandanya.

## Hint

A $3\times3$ matrix has $3!=6$ elementary products, indexed by the six permutations of $1,2,3$. Count inversions for each permutation to fix the sign.

## Solution

The six elementary products, one per column permutation of $1,2,3$:

| Elementary product | Column combination | Transpositions of $1,2,3$ | Permutation parity | Sign |
| --- | --- | --- | --- | --- |
| $a_{11}a_{22}a_{33}=3\cdot2\cdot5=30$ | $1,2,3$ | 0 | genap | $+$ |
| $a_{11}a_{23}a_{32}=3\cdot0\cdot4=0$ | $1,3,2$ | 1 | ganjil | $-$ |
| $a_{12}a_{21}a_{33}=0\cdot1\cdot5=0$ | $2,1,3$ | 1 | ganjil | $-$ |
| $a_{12}a_{23}a_{31}=0\cdot0\cdot4=0$ | $2,3,1$ | 2 | genap | $+$ |
| $a_{13}a_{21}a_{32}=0\cdot1\cdot4=0$ | $3,1,2$ | 2 | genap | $+$ |
| $a_{13}a_{22}a_{31}=0\cdot2\cdot4=0$ | $3,2,1$ | 3 | ganjil | $-$ |

Therefore

$$\det(A)=30-0-0+0+0-0=30,$$

which matches the product of the diagonal entries of this triangular matrix, $3\cdot2\cdot5=30$.
