---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
question_number: 4
question_label: "Matriks standar komposisi proyeksi-pencerminan"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

Matriks standar komposisi transformasi linier pada ruang Euclid

$T_1$ proyeksi ortogonal pada sumbu-x

$T_2$ pencerminan terhadap garis $y = x$

Tentukan matriks standar $T_2 \circ T_1$.

## Hint

Read the standard matrix of each map off the images of the standard basis vectors, then multiply the two matrices in the order of the composition.

## Solution

Projection on the $x$-axis sends $e_1$ to $e_1$ and $e_2$ to $0$, while reflection about $y = x$ swaps $e_1$ and $e_2$:

$$[T_1] = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \qquad [T_2] = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}.$$

By the composition rule $[T_2 \circ T_1] = [T_2][T_1]$:

$$[T_2 \circ T_1] = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}.$$

Direct check: $T_1\begin{pmatrix} a_1 \\ a_2 \end{pmatrix} = \begin{pmatrix} a_1 \\ 0 \end{pmatrix}$ and reflecting about $y = x$ swaps the coordinates, so

$$T_2(T_1(a)) = \begin{pmatrix} 0 \\ a_1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} a_1 \\ a_2 \end{pmatrix},$$

which is the printed matrix.
