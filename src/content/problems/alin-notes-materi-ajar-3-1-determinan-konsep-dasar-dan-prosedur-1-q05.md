---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 5
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 19)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 2:

Hitunglah semua kofaktor matriks berikut ini:

$$A=\begin{pmatrix}3&0&0\\1&2&0\\4&4&5\end{pmatrix}$$

Pola tanda kofaktor:

$$\begin{pmatrix}+&-&+\\-&+&-\\+&-&+\end{pmatrix}$$

## Hint

For each position delete its row and column, take the $2\times2$ determinant that remains, and multiply by the sign from the checkerboard pattern.

## Solution

The nine cofactors are

$$C_{11}=10,\quad C_{12}=-5,\quad C_{13}=-4,$$

$$C_{21}=0,\quad C_{22}=15,\quad C_{23}=-12,$$

$$C_{31}=0,\quad C_{32}=0,\quad C_{33}=6.$$

Worked entries:

- $C_{11}=+\det\begin{pmatrix}2&0\\4&5\end{pmatrix}=10$
- $C_{12}=-\det\begin{pmatrix}1&0\\4&5\end{pmatrix}=-5$
- $C_{13}=+\det\begin{pmatrix}1&2\\4&4\end{pmatrix}=-4$
- $C_{22}=+\det\begin{pmatrix}3&0\\4&5\end{pmatrix}=15$
- $C_{23}=-\det\begin{pmatrix}3&0\\4&4\end{pmatrix}=-12$
- $C_{33}=+\det\begin{pmatrix}3&0\\1&2\end{pmatrix}=6$

The slide prints the same values.
