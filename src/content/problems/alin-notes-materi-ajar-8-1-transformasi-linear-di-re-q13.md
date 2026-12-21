---
id: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.1 Transformasi Linear di Ruang Euclid"
paper_slug: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re"
question_number: 13
question_label: "Contoh 7"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 46)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 7: $T: \mathbb{R}^3 \to \mathbb{R}^2$ dengan

$$T: \begin{bmatrix} u_1 \\ u_2 \\ u_3 \end{bmatrix} \mapsto \begin{bmatrix} 2u_1 + 3u_2 \\ 4u_3 \end{bmatrix}.$$

Tentukan matriks standar $[T]$.

## Hint

By Theorem 8.2, the columns of $[T]$ are the images of the standard basis vectors, $[T] = [\,T(e_1)\ T(e_2)\ T(e_3)\,]$. Evaluate $T$ on $i = e_1$, $j = e_2$, and $k = e_3$.

## Solution

Using the standard basis vectors $i = (1,0,0)$, $j = (0,1,0)$, and $k = (0,0,1)$:

$$T(i) = \begin{bmatrix} 2 \cdot 1 + 3 \cdot 0 \\ 4 \cdot 0 \end{bmatrix} = \begin{bmatrix} 2 \\ 0 \end{bmatrix}, \qquad T(j) = \begin{bmatrix} 2 \cdot 0 + 3 \cdot 1 \\ 4 \cdot 0 \end{bmatrix} = \begin{bmatrix} 3 \\ 0 \end{bmatrix}, \qquad T(k) = \begin{bmatrix} 2 \cdot 0 + 3 \cdot 0 \\ 4 \cdot 1 \end{bmatrix} = \begin{bmatrix} 0 \\ 4 \end{bmatrix}.$$

These images are the columns of the standard matrix:

$$[T] = \begin{bmatrix} 2 & 3 & 0 \\ 0 & 0 & 4 \end{bmatrix}.$$

Check:

$$[T]\begin{bmatrix} u_1 \\ u_2 \\ u_3 \end{bmatrix} = \begin{bmatrix} 2u_1 + 3u_2 + 0u_3 \\ 0u_1 + 0u_2 + 4u_3 \end{bmatrix} = \begin{bmatrix} 2u_1 + 3u_2 \\ 4u_3 \end{bmatrix} = T\begin{bmatrix} u_1 \\ u_2 \\ u_3 \end{bmatrix}.$$
