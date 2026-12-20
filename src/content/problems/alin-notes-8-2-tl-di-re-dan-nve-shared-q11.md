---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 11
question_label: "Contoh 10"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-2-tl-di-re-dan-nve-shared-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 28)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 29)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 30)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 31)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide labels 'Matriks standar' and 'Nilai eigen' as headings. The task sentence makes those headings explicit."
---

## Problem

Contoh 10: Proyeksi pada sumbu-x

Proyeksi ortogonal pada sumbu-x:

- memetakan $(2, 9)$ ke $(2, 0)$
- memetakan $(-7, 8)$ ke $(-7, 0)$
- memetakan $(7, 0)$ ke $(7, 0)$
- memetakan $(0, 9)$ ke $(0, 0)$
- menetakan $(x, y)$ ke $(x, 0)$ → rumus fungsi

Tentukan rumus fungsi, matriks standar, dan nilai eigen dari $T$.

## Hint

Projection onto the x-axis keeps the first coordinate and kills the second. Build the matrix column by column from $T(1,0)$ and $T(0,1)$.

## Solution

The formula is $T(x, y) = (x, 0)$, so

$$T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} x \\ 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix},$$

hence $[T] = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$.

The matrix is diagonal, so its eigenvalues are the diagonal entries, $1$ and $0$. Directly from the definition:

- Horizontal nonzero vectors satisfy $T(a, 0) = (a, 0) = 1 \cdot (a, 0)$, so $1$ is an eigenvalue with eigenvectors on the x-axis.
- Vertical nonzero vectors satisfy $T(0, b) = (0, 0) = 0 \cdot (0, b)$, so $0$ is an eigenvalue with eigenvectors on the y-axis.

The zero vector is never an eigenvector. Since $\det(T) = 0$, the matrix is singular and $0$ must be an eigenvalue.
