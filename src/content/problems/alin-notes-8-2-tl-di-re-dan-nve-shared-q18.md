---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 18
question_label: "Contoh 21"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-2-tl-di-re-dan-nve-shared-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 21: Pencerminan thd bidang-xy di $\mathbb{R}^3$

$$T\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} x \\ y \\ -z \end{pmatrix} = \begin{pmatrix} 1 \cdot x + 0 \cdot y + 0 \cdot z \\ 0 \cdot x + 1 \cdot y + 0 \cdot z \\ 0 \cdot x + 0 \cdot y + -1 \cdot z \end{pmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix}$$

matriks standar $= \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix}$

a. Tentukan vektor eigen untuk nilai eigen $T$.

b. Vektor apa yang dipetakan ke vektor nol?

c. Hitung $\det(T)$.

## Hint

The standard matrix is diagonal, so read the eigenvalues from the diagonal. For (b) solve $T(x, y, z) = (0, 0, 0)$.

## Solution

The standard matrix is diagonal, $\operatorname{diag}(1, 1, -1)$, so its eigenvalues are $1$ and $-1$.

- $\lambda = 1$: $T(a, b, 0) = (a, b, 0)$ for every $(a, b, 0) \neq (0, 0, 0)$, so the nonzero vectors of the xy-plane are eigenvectors.
- $\lambda = -1$: $T(0, 0, c) = (0, 0, -c) = -1 \cdot (0, 0, c)$ for $c \neq 0$, so the nonzero vectors of the z-axis are eigenvectors.

a. For the eigenvalue $-1$ the eigenvectors are $(0, 0, c)$ with $c \neq 0$. For the eigenvalue $1$ they are $(a, b, 0)$ with $(a, b) \neq (0, 0)$.

b. $T(x, y, z) = (0, 0, 0)$ forces $x = 0$, $y = 0$ and $-z = 0$. Only the zero vector is mapped to the zero vector, since the matrix is invertible.

c. $\det(T) = 1 \cdot 1 \cdot (-1) = -1$, the product of the eigenvalues.
