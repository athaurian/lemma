---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 4
question_label: "Matriks standar komposisi proyeksi dan pencerminan"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 9)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide has no printed task sentence. The task is taken from the slide title and from the computation displayed on it."
  - "The figure is a sketch of the two transformations on a vector a. It is described in the solution instead of being embedded."
---

## Problem

Matriks standar komposisi transformasi linear pada ruang Euclid

Misalkan $T_1$ adalah proyeksi ortogonal pada sumbu-$x$ dan $T_2$ adalah pencerminan terhadap garis $y = x$.

1. Tentukan $[T_1]$ dan $[T_2]$.
2. Tentukan matriks standar $[T_2 \circ T_1]$ dan rumus $\left(T_2 \circ T_1\right)\begin{bmatrix} a_1 \\ a_2 \end{bmatrix}$.

## Hint

The columns of a standard matrix are the images of the standard basis vectors. Multiply the two matrices in the order $[T_2][T_1]$ for the composition $T_2 \circ T_1$.

## Solution

1. Projection on the $x$-axis sends $e_1 = (1,0)$ to itself and $e_2 = (0,1)$ to $0$, so

$$[T_1] = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}.$$

Reflection across $y = x$ sends $(x,y)$ to $(y,x)$, hence $e_1 \mapsto e_2$ and $e_2 \mapsto e_1$, so

$$[T_2] = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$

2. First apply $T_1$, then $T_2$:

$$\left(T_2 \circ T_1\right)\begin{bmatrix} a_1 \\ a_2 \end{bmatrix} = T_2\begin{bmatrix} a_1 \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ a_1 \end{bmatrix}.$$

In matrix form,

$$\left(T_2 \circ T_1\right)\begin{bmatrix} a_1 \\ a_2 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} a_1 \\ a_2 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} a_1 \\ a_2 \end{bmatrix},$$

so

$$[T_2 \circ T_1] = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}.$$
