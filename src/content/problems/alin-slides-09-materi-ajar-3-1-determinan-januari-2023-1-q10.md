---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 10
question_label: "Determinan matriks 3x3"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 33)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Determinan matriks 3x3

$$A = \begin{pmatrix} 3 & 0 & 0 \\ 1 & 2 & 0 \\ 4 & 4 & 5 \end{pmatrix}$$

Tentukan $\det(A)$ dengan definisi determinan secara kombinatorik, yaitu melalui semua hasil kali elementer beserta tandanya.

## Hint

List the $3! = 6$ column permutations, count the inversions of each to fix the sign, and multiply one entry from each row. Most products contain a zero entry.

## Solution

There are $3! = 6$ elementary products.

| Kombinasi kolom | Jumlah inversi | Jenis permutasi | Tanda | Hasil kali elementer |
| --- | --- | --- | --- | --- |
| $1,2,3$ | $0$ | genap | $+$ | $a_{11}a_{22}a_{33} = 3 \cdot 2 \cdot 5 = 30$ |
| $1,3,2$ | $1$ | ganjil | $-$ | $a_{11}a_{23}a_{32} = 3 \cdot 0 \cdot 4 = 0$ |
| $2,1,3$ | $1$ | ganjil | $-$ | $a_{12}a_{21}a_{33} = 0 \cdot 1 \cdot 5 = 0$ |
| $2,3,1$ | $2$ | genap | $+$ | $a_{12}a_{23}a_{31} = 0 \cdot 0 \cdot 4 = 0$ |
| $3,1,2$ | $2$ | genap | $+$ | $a_{13}a_{21}a_{32} = 0 \cdot 1 \cdot 4 = 0$ |
| $3,2,1$ | $3$ | ganjil | $-$ | $a_{13}a_{22}a_{31} = 0 \cdot 2 \cdot 4 = 0$ |

Summing the signed products,
$$\det(A) = 30 - 0 - 0 + 0 + 0 - 0 = 30.$$

This matches the value shown on the slide.
