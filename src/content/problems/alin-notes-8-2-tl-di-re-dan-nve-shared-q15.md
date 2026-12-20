---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 15
question_label: "Contoh 15"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-2-tl-di-re-dan-nve-shared-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 45)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 46)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 15: Pencerminan terhadap sumbu-x di $\mathbb{R}^2$

$\vec{a} = \begin{bmatrix} x \\ y \end{bmatrix}$, $T(\vec{a}) = \begin{bmatrix} x \\ -y \end{bmatrix}$

Pencerminan terhadap sumbu-x:

• Tentukan matriks standar dari $T$

• Tentukan peta dari $(2, 3)$, $(9, 0)$ $(0, 9)$

• Tentukan vektor-vektor yang dicerminkan ke dirinya sendiri. (n eigen 1)

• Tentukan vektor-vektor yang dipetakan ke kebalikannya. (n eigen -1)

• Tentukan nilai-nilai dan vektor-vektor eigen $T$ dengan 2 cara. (cara dua dengan menentukan NVE $[T]$

## Hint

Reflection across the x-axis keeps the first coordinate and negates the second. Compute $T(e_1)$ and $T(e_2)$ for the matrix, and solve $T(v) = \lambda v$ directly and from $\det([T] - \lambda I) = 0$.

## Solution

$T(x, y) = (x, -y)$, so

$$[T] = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}.$$

Images: $(2, 3) \mapsto (2, -3)$, $(9, 0) \mapsto (9, 0)$, $(0, 9) \mapsto (0, -9)$.

Fixed vectors: $T(x, y) = (x, y)$ needs $-y = y$, so $y = 0$. The nonzero vectors on the x-axis are fixed, giving eigenvalue $1$.

Vectors mapped to their negatives: $T(x, y) = -(x, y)$ needs $x = -x$ and $-y = -y$, so $x = 0$. The nonzero vectors on the y-axis are flipped, giving eigenvalue $-1$.

Both ways:

- From the definition, $T(a, 0) = 1 \cdot (a, 0)$ and $T(0, b) = -1 \cdot (0, b)$.
- From the matrix, $\det([T] - \lambda I) = (1 - \lambda)(-1 - \lambda) = 0$, so $\lambda = 1$ or $\lambda = -1$. The eigenspaces are $E_1 = \operatorname{span}\{(1, 0)\}$ (x-axis) and $E_{-1} = \operatorname{span}\{(0, 1)\}$ (y-axis).

Also $\det(T) = -1$, the product of the eigenvalues.
