---
id: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.1 Transformasi Linear di Ruang Euclid"
paper_slug: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re"
question_number: 3
question_label: "Contoh 2d"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 15)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 16)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 2d: Transformasi Linear

$$T_2: \mathbb{R}^3 \to \mathbb{R}^4, \qquad T_2: \begin{bmatrix} a \\ b \\ c \end{bmatrix} \mapsto \begin{bmatrix} b \\ 2a \\ 3a + b + 2c \\ 0 \end{bmatrix}.$$

$T_2$ adalah transformasi linear. Tunjukkan bahwa $T_2$ dapat dikerjakan dengan perkalian matriks. Buktikan (sebagai laporan).

## Hint

Every component of $T_2$ is a homogeneous linear combination of the input variables, so linearity is componentwise. For the matrix, evaluate $T_2$ on the standard basis and use those images as the columns.

## Solution

Write $u = (a_1, b_1, c_1)$, $v = (a_2, b_2, c_2)$, and a scalar $k$.

Additivity:

$$T_2(u + v) = \begin{bmatrix} b_1 + b_2 \\ 2(a_1 + a_2) \\ 3(a_1 + a_2) + (b_1 + b_2) + 2(c_1 + c_2) \\ 0 \end{bmatrix} = T_2(u) + T_2(v).$$

Homogeneity:

$$T_2(ku) = \begin{bmatrix} kb_1 \\ 2ka_1 \\ 3ka_1 + kb_1 + 2kc_1 \\ 0 \end{bmatrix} = k\begin{bmatrix} b_1 \\ 2a_1 \\ 3a_1 + b_1 + 2c_1 \\ 0 \end{bmatrix} = kT_2(u).$$

So $T_2$ is linear. For the standard matrix, evaluate $T_2$ on $e_1 = (1,0,0)$, $e_2 = (0,1,0)$, and $e_3 = (0,0,1)$:

$$T_2(e_1) = \begin{bmatrix} 0 \\ 2 \\ 3 \\ 0 \end{bmatrix}, \qquad T_2(e_2) = \begin{bmatrix} 1 \\ 0 \\ 1 \\ 0 \end{bmatrix}, \qquad T_2(e_3) = \begin{bmatrix} 0 \\ 0 \\ 2 \\ 0 \end{bmatrix}.$$

Using these as the columns,

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 2 & 0 & 0 \\ 3 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix}, \qquad A\begin{bmatrix} a \\ b \\ c \end{bmatrix} = \begin{bmatrix} b \\ 2a \\ 3a + b + 2c \\ 0 \end{bmatrix} = T_2\begin{bmatrix} a \\ b \\ c \end{bmatrix}.$$

This is the matrix shown on the slide, so $T_2(v) = Av$ as claimed.
