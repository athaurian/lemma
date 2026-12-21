---
id: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.2 Nilai dan Vektor Eigen Diagonalisasi"
paper_slug: "alin-notes-materi-ajar-7-2-nilai-dan-vektor-eigen-diagonalisasi"
question_number: 9
question_label: "Latihan 10: informasi dari persamaan karakteristik"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_2 Nilai dan Vektor Eigen Diagonalisasi.pdf (p. 21)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 10: informasi dari persamaan karakteristik

Misalkan $A$ adalah matriks $6 \times 6$ yang memiliki persamaan karakteristik $\lambda^2(\lambda-1)(\lambda-2)^3 = 0$. Sebutkan kemungkinan-kemungkinan dimensi dari ruang-ruang eigen dari $A$?

## Hint

For each eigenvalue, the dimension of its eigenspace is at least $1$ and at most its algebraic multiplicity, the exponent in the characteristic polynomial. The matrix is $6 \times 6$, so the multiplicities add up to $6$.

## Solution

The algebraic multiplicities are read from the exponents:

- $\lambda = 0$ has algebraic multiplicity $2$.
- $\lambda = 1$ has algebraic multiplicity $1$.
- $\lambda = 2$ has algebraic multiplicity $3$.

For every eigenvalue, $1 \le \dim(E_\lambda) \le$ algebraic multiplicity, because the eigenspace has at least one nonzero eigenvector and its dimension cannot exceed the multiplicity of the root. Therefore:

- Ruang eigen untuk $\lambda = 0$ dapat memiliki dimensi $1$ atau $2$.
- Ruang eigen untuk $\lambda = 1$ harus memiliki dimensi $1$.
- Ruang eigen untuk $\lambda = 2$ dapat memiliki dimensi $1$, $2$, atau $3$.

The matrix is diagonalizable exactly when all three dimensions reach their upper bounds, since then $2 + 1 + 3 = 6$ independent eigenvectors exist.
