---
id: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.1 Transformasi Linear di Ruang Euclid"
paper_slug: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re"
question_number: 14
question_label: "shear searah sumbu-x"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 47)"
rubric_files: []
has_diagram: false
---

## Problem

shear searah sumbu-$x$

Terhadap sumbu-$x$:

$$(x, y) \mapsto (x + ky, y),$$

matriks standard:

$$\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}.$$

Bagaimana shear sebesar $k$ searah sumbu-$y$? Bandingkan shear dengan ekspansi ke arah sumbu-$x$.

## Hint

Swap the roles of the coordinates to get the $y$-shear. For the comparison, write the expansion matrix and compare the two maps.

## Solution

Shear along the $x$-axis keeps $y$ and adds $ky$ to $x$. Its matrix is $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$.

For a shear of size $k$ along the $y$-axis the roles of $x$ and $y$ swap: the point $(x, y)$ goes to $(x, y + kx)$, so

$$(x, y) \mapsto (x, y + kx), \qquad \begin{bmatrix} x \\ y + kx \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ k & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}.$$

The standard matrix is $\begin{bmatrix} 1 & 0 \\ k & 1 \end{bmatrix}$. The $y$-axis is fixed pointwise, and the $x$ coordinate is unchanged.

Comparison with the expansion along the $x$-axis, $(x, y) \mapsto (kx, y)$ with matrix $\begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}$:

- Both leave the second coordinate $y$ unchanged. The shear fixes the $x$-axis pointwise and shifts $x$ by $ky$, while the expansion multiplies $x$ by $k$ and fixes the $y$-axis pointwise.
- The shear has determinant $1$ for every $k$. It preserves area and is invertible for every $k$, with inverse the shear by $-k$: $\begin{bmatrix} 1 & -k \\ 0 & 1 \end{bmatrix}$. The expansion has determinant $k$. It scales area by $k$ and is invertible only when $k \neq 0$.
- For $k \neq 0$ the shear has the single eigenvalue $1$ (double) with eigenspace the $x$-axis, so it is not diagonalizable. The expansion has eigenvalues $k$ and $1$.
- For $k = 1$ both maps are the identity.
