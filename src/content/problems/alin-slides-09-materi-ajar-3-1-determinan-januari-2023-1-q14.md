---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 14
question_label: "Latihan 4"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 43)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 4

Hitunglah dengan cepat nilai determinan matriks berikut ini:

$$D = \begin{pmatrix} -19 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 18 \end{pmatrix}, \qquad K = \begin{pmatrix} 14 & 98 & 0 & 42 \\ 15 & 11 & 0 & 54 \\ 70 & 42 & 0 & 31 \\ 82 & 74 & 0 & 66 \end{pmatrix}$$

$$B = \begin{pmatrix} 12 & 27 & 56 & 11 \\ 13 & 1 & 23 & 90 \\ 11 & 35 & 11 & 41 \\ 0 & 0 & 0 & 0 \end{pmatrix}, \qquad M = \begin{pmatrix} 41 & 10 & -14 \\ 41 & 10 & -14 \\ 0 & -9 & 1 \end{pmatrix}$$

## Hint

Do not expand. Look for a zero row, a zero column, or two identical rows.

## Solution

All four determinants are zero:

- $\det(D) = 0$: row 2 is a zero row (also column 1 has only one nonzero entry, but the zero row settles it).
- $\det(K) = 0$: column 3 is a zero column.
- $\det(B) = 0$: row 4 is a zero row.
- $\det(M) = 0$: rows 1 and 2 are identical.

These agree with the values printed on the slide.
