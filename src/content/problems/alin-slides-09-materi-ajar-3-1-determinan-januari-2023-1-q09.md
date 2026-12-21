---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 9
question_label: "Contoh: determinan matriks 2x2"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 32)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Contoh: determinan matriks 2x2

$$A_2 = \begin{pmatrix} 1 & 3 \\ 3 & 2 \end{pmatrix}$$

Tentukan semua hasil kali elementer beserta tandanya, lalu hitung $\det(A_2)$ dengan definisi determinan secara kombinatorik.

## Hint

For a $2 \times 2$ matrix the elementary products correspond to the column permutations $1,2$ and $2,1$. A permutation with an even number of inversions gets a plus sign, an odd number a minus sign.

## Solution

There are $2! = 2$ elementary products.

| Kombinasi indeks kolom | Jumlah inversi | Jenis permutasi | Tanda | Hasil kali elementer |
| --- | --- | --- | --- | --- |
| $1,2$ | $0$ | genap | $+$ | $a_{11}a_{22} = 1 \cdot 2 = 2$ |
| $2,1$ | $1$ | ganjil | $-$ | $a_{12}a_{21} = 3 \cdot 3 = 9$ |

Thus
$$\det(A_2) = (+)(2) + (-)(9) = 2 - 9 = -7.$$

This matches the two signed products shown on the slide.
