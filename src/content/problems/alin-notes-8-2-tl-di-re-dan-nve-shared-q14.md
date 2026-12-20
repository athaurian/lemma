---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 14
question_label: "Contoh 13"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-2-tl-di-re-dan-nve-shared-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 41)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints 'matriks standard' next to each figure. The task sentence makes the request explicit, and the Delatasi/kontraksi blanks are completed in the solution."
---

## Problem

Contoh 13: Ekspansi searah sumbu-x & sumbu-y

Terhadap sumbu-x: $(x, y) \mapsto (kx, y)$

Terhadap sumbu-y: $(x, y) \mapsto (x, ky)$

Tentukan matriks standar masing-masing transformasi.

Delatasi $k$ ….., kontraksi $k$ …..

## Hint

Read each matrix from the images of $(1, 0)$ and $(0, 1)$, or simply match each coordinate change with one column.

## Solution

For expansion along the x-axis, $(x, y) \mapsto (kx, y) = (kx + 0y, 0x + 1y)$, so

$$[T] = \begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}.$$

For expansion along the y-axis, $(x, y) \mapsto (x, ky) = (1x + 0y, 0x + ky)$, so

$$[T] = \begin{bmatrix} 1 & 0 \\ 0 & k \end{bmatrix}.$$

The x-axis expansion stretches the first coordinate and leaves the y-axis fixed, and the y-axis expansion does the reverse.

Delatasi (dilation) is the case $k > 1$, where vectors lengthen. Kontraksi (contraction) is $0 < k < 1$, where they shorten. For $k = 1$ both are the identity.
