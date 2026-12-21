---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 5
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 15)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 2:

Hitunglah semua kofaktor matriks berikut ini:

$$A = \begin{pmatrix} 3 & 0 & 0 \\ 1 & 2 & 0 \\ 4 & 4 & 5 \end{pmatrix}$$

Pola tanda kofaktor:

$$\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$$

## Hint

For each entry delete its row and column, take the determinant of the remaining $2 \times 2$ block, and attach the sign shown in the pattern.

## Solution

- $C_{11} = +\det\begin{pmatrix} 2 & 0 \\ 4 & 5 \end{pmatrix} = 10$
- $C_{12} = -\det\begin{pmatrix} 1 & 0 \\ 4 & 5 \end{pmatrix} = -5$
- $C_{13} = +\det\begin{pmatrix} 1 & 2 \\ 4 & 4 \end{pmatrix} = 4 - 8 = -4$
- $C_{21} = -\det\begin{pmatrix} 0 & 0 \\ 4 & 5 \end{pmatrix} = 0$
- $C_{22} = +\det\begin{pmatrix} 3 & 0 \\ 4 & 5 \end{pmatrix} = 15$
- $C_{23} = -\det\begin{pmatrix} 3 & 0 \\ 4 & 4 \end{pmatrix} = -12$
- $C_{31} = +\det\begin{pmatrix} 0 & 0 \\ 2 & 0 \end{pmatrix} = 0$
- $C_{32} = -\det\begin{pmatrix} 3 & 0 \\ 1 & 0 \end{pmatrix} = 0$
- $C_{33} = +\det\begin{pmatrix} 3 & 0 \\ 1 & 2 \end{pmatrix} = 6$

These agree with the values printed on the slide: $C_{11} = 10$, $C_{12} = -5$, $C_{13} = -4$, $C_{21} = 0$, $C_{22} = 15$, $C_{23} = -12$, $C_{31} = 0$, $C_{32} = 0$, $C_{33} = 6$.
