---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 9
question_label: "Contoh 8"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-2-tl-di-re-dan-nve-shared-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 22)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 8: Matriks std transformasi linear

Soal: Tentukan matriks standard $[T]$

$$T: \begin{bmatrix} a \\ b \\ c \end{bmatrix} \mapsto \begin{bmatrix} 2a + b + c \\ 3b \end{bmatrix}$$

## Hint

The columns of $[T]$ are the images of the standard basis vectors, $T(e_1)$, $T(e_2)$, $T(e_3)$.

## Solution

$$[T] = \begin{bmatrix} 2 & 1 & 1 \\ 0 & 3 & 0 \end{bmatrix}.$$

Indeed $T(e_1) = \begin{bmatrix} 2 \\ 0 \end{bmatrix}$, $T(e_2) = \begin{bmatrix} 1 \\ 3 \end{bmatrix}$ and $T(e_3) = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, which are exactly the columns. Multiplying,

$$\begin{bmatrix} 2 & 1 & 1 \\ 0 & 3 & 0 \end{bmatrix}\begin{bmatrix} a \\ b \\ c \end{bmatrix} = \begin{bmatrix} 2a + b + c \\ 3b \end{bmatrix}.$$

The matrix is $2 \times 3$: two rows for $\mathbb{R}^2$ and three columns for $\mathbb{R}^3$.
