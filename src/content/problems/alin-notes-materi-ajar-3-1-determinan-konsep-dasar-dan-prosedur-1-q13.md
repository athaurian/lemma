---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 13
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 44)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 3: menghitung determinan matriks sederhana

Hitunglah determinan matriks berikut:

- Matriks diagonal: $D=\begin{pmatrix}9&0&0\\0&7&0\\0&0&8\end{pmatrix}$
- Matriks segitiga: $S=\begin{pmatrix}1&2&3\\0&2&-4\\0&0&5\end{pmatrix}$
- Matriks dengan baris nol: $B=\begin{pmatrix}1&6&7\\-9&7&2\\0&0&0\end{pmatrix}$
- Matriks dengan kolom nol: $K=\begin{pmatrix}0&2&3\\0&1&-4\\0&-9&1\end{pmatrix}$
- Matriks dengan dua baris sama: $M=\begin{pmatrix}4&1&-4\\4&1&-4\\0&-9&1\end{pmatrix}$

## Hint

Use the special shapes: diagonal and triangular matrices give the product of the diagonal entries, a zero row or column forces $0$, and so do two equal rows.

## Solution

- $D$ is diagonal, so $\det(D)=9\cdot7\cdot8=504$.
- $S$ is triangular, so $\det(S)=1\cdot2\cdot5=10$.
- $B$ has a zero third row, so every elementary product contains a zero and $\det(B)=0$.
- $K$ has a zero first column, so $\det(K)=0$.
- $M$ has two identical rows, so $\det(M)=0$.

