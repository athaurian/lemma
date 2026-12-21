---
id: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.1 Transformasi Linear di Ruang Euclid"
paper_slug: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re"
question_number: 8
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 30)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 1: proyeksi pada sumbu-$y$

1. Tentukan hasil proyeksi vektor $(x, y)$ pada sumbu-$y$.
2. Tulislah setiap komponen sebagai kombinasi linear $x$ dan $y$.
3. Tentukan matriks standar operator linear proyeksi pada sumbu-$y$.
4. Tentukan semua nilai eigen dari matriks tersebut.

## Hint

Projection onto the $y$-axis keeps the $y$ coordinate and kills $x$. Build the standard matrix from the images of $e_1$ and $e_2$, then solve $\det([T] - \lambda I) = 0$.

## Solution

1. The projected vector is $(0, y)$.
2. As a linear combination of $x$ and $y$,

$$T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ y \end{bmatrix} = \begin{bmatrix} 0 \cdot x + 0 \cdot y \\ 0 \cdot x + 1 \cdot y \end{bmatrix}.$$

Both components are linear in $x$ and $y$.

3. The standard matrix collects the coefficients:

$$[T] = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}.$$

It is also the matrix whose columns are $T(e_1) = (0,0)$ and $T(e_2) = (0,1)$.

4. The matrix is diagonal, so its eigenvalues are its diagonal entries, $1$ and $0$. Directly,

$$\det([T] - \lambda I) = \det\begin{bmatrix} -\lambda & 0 \\ 0 & 1 - \lambda \end{bmatrix} = -\lambda(1 - \lambda) = \lambda(\lambda - 1),$$

whose roots are $\lambda = 0$ and $\lambda = 1$. The eigenvectors for $1$ are the nonzero vectors $(0, b)$ on the $y$-axis, and the eigenvectors for $0$ are the nonzero vectors $(a, 0)$ on the $x$-axis.
