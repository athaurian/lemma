---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 20
question_label: "Contoh 26"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-2-tl-di-re-dan-nve-shared-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 26: Shear searah sumbu-x

Terhadap sumbu-x: $(x, y) \mapsto (x + ky, y)$

matriks standard $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$

Bagaimana shear sebesar $k$ searah sumbu-y?

## Hint

Swap the roles of the coordinates: a shear along the y-axis leaves $x$ fixed and shifts $y$ by $k$ times $x$.

## Solution

A shear along the y-axis leaves the x-coordinate fixed and adds $k$ times $x$ to $y$:

$$(x, y) \mapsto (x, kx + y) = \begin{bmatrix} 1 & 0 \\ k & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix},$$

so its standard matrix is

$$\begin{bmatrix} 1 & 0 \\ k & 1 \end{bmatrix}.$$

For example, with $k = 2$, the point $(1, 1)$ moves to $(1, 3)$.

Both shears have determinant $1$ and eigenvalue $1$ (repeated). Unlike the expansion of Contoh 13, a shear does not stretch an axis: the x-shear sends $(0, y)$ to $(ky, y)$, sliding it sideways by an amount proportional to its height, while the y-shear sends $(x, 0)$ to $(x, kx)$.
