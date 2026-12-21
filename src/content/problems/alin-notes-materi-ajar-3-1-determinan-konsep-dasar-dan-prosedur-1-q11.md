---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 11
question_label: "Determinan matriks 4x4"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 38-40)"
rubric_files: []
has_diagram: false
---

## Problem

Determinan matriks 4x4

$$A=\begin{pmatrix}a_{11}&a_{12}&a_{13}&a_{14}\\a_{21}&a_{22}&a_{23}&a_{24}\\a_{31}&a_{32}&a_{33}&a_{34}\\a_{41}&a_{42}&a_{43}&a_{44}\end{pmatrix}$$

Ada berapa hasil kali elementer matriks A 4x4?

Tentukan salah satu hasil kali elementer dan tandanya.

Kemudian hitung determinan

$$A=\begin{pmatrix}3&0&0&1\\1&2&0&0\\4&4&5&0\\1&4&5&1\end{pmatrix}$$

dengan definisi kombinatorik.

## Hint

An $n\times n$ matrix has $n!$ elementary products, one per column permutation. For a chosen product, count the inversions of its column permutation to get the sign. For the numeric matrix, most of the 24 products vanish.

## Solution

A $4\times4$ matrix has $4!=24$ elementary products, since each product is determined by a permutation of the columns $1,2,3,4$.

One of them is $a_{12}a_{23}a_{31}a_{44}$, taken from columns $2,3,1,4$. The permutation $2,3,1,4$ has $1+1+0+0=2$ inversions, so it is even and the signed product is $(+)\,a_{12}a_{23}a_{31}a_{44}$.

For the numeric matrix, only five of the 24 signed products are nonzero:

| Perkalian elementer bertanda | Nilai |
| --- | --- |
| $+a_{11}a_{22}a_{33}a_{44}$ | $+30$ |
| $-a_{14}a_{21}a_{32}a_{43}$ | $-20$ |
| $+a_{14}a_{21}a_{33}a_{42}$ | $+20$ |
| $+a_{14}a_{22}a_{31}a_{43}$ | $+40$ |
| $-a_{14}a_{22}a_{33}a_{41}$ | $-10$ |

Summing them,

$$\det(A)=30-20+20+40-10=60.$$
