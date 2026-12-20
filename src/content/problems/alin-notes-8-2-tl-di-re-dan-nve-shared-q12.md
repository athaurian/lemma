---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 12
question_label: "Latihan: proyeksi pada sumbu-y"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-2-tl-di-re-dan-nve-shared-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 33)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan: proyeksi pada sumbu-y

1. Vektor apa saja yang dipetakan (diproyeksikan) ke diri sendiri?
2. Vektor apa saja yang diproyeksikan ke titik pangkal?

## Hint

For orthogonal projection onto the y-axis, $T(x, y) = (0, y)$. Ask when $(0, y) = (x, y)$ and when $(0, y) = (0, 0)$.

## Solution

The projection is $T(x, y) = (0, y)$, with standard matrix

$$[T] = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}.$$

1. $T(x, y) = (x, y)$ means $(0, y) = (x, y)$, hence $x = 0$. Every vector on the y-axis, $\{(0, b) : b \in \mathbb{R}\}$, is fixed:

$$T(0, b) = (0, b) = 1 \cdot (0, b).$$

So $1$ is an eigenvalue, and $(0, b)$ is an eigenvector whenever $b \neq 0$.

2. $T(x, y) = (0, 0)$ means $y = 0$. Every vector on the x-axis, $\{(a, 0) : a \in \mathbb{R}\}$, is projected onto the origin:

$$T(a, 0) = (0, 0) = 0 \cdot (a, 0).$$

So $0$ is an eigenvalue, and $(a, 0)$ is an eigenvector whenever $a \neq 0$.

The zero vector also maps to the origin, but it is not counted as an eigenvector.
