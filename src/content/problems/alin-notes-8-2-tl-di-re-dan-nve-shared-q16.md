---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 16
question_label: "Contoh 16"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-2-tl-di-re-dan-nve-shared-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 47)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 48)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 16: Pencerminan terhadap sumbu-y di $\mathbb{R}^2$

Tentukan nilai dan vektor eigen.

## Hint

Write the reflection as $T(x, y) = (-x, y)$ and build its standard matrix. Then solve $T(v) = \lambda v$.

## Solution

The reflection is $T(x, y) = (-x, y)$, so

$$[T] = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad \det(T) = -1.$$

From the definition:

- Horizontal nonzero vectors satisfy $T(a, 0) = (-a, 0) = -1 \cdot (a, 0)$, so $-1$ is an eigenvalue.
- Vertical nonzero vectors satisfy $T(0, b) = (0, b) = 1 \cdot (0, b)$, so $1$ is an eigenvalue.

From the matrix: $\det([T] - \lambda I) = (-1 - \lambda)(1 - \lambda) = 0$, giving $\lambda = -1$ and $\lambda = 1$. The eigenspaces are $E_{-1} = \operatorname{span}\{(1, 0)\}$ (x-axis) and $E_1 = \operatorname{span}\{(0, 1)\}$ (y-axis).
