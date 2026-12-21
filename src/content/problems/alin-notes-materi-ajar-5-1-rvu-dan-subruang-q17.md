---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 17
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-1-rvu-dan-subruang-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_1 RVU dan Subruang.pdf (p. 63)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 2: subruang dari $M^{2\times2}$.

Apakah berikut ini subruang dari $M^{2\times2}$?

- Himpunan semua matriks $2 \times 2$ yang mempunyai invers
- Himpunan semua matriks $2 \times 2$ yang berbentuk $\begin{pmatrix} a & 1 \\ 1 & a \end{pmatrix}$
- Himpunan semua matriks $2 \times 2$ yang berbentuk $\begin{pmatrix} a & 0 \\ 0 & b \end{pmatrix}$
- Himpunan semua matriks $2 \times 2$
- Himpunan $\left\{ \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} \right\}$

## Hint

A subset of a vector space is a subspace when it is nonempty and closed under addition and scalar multiplication. One counterexample is enough to refute closure.

## Solution

1. Not a subspace. The zero matrix has no inverse, so the set has no zero element, and $I + (-I) = 0$ shows it is not closed under addition even though $I$ and $-I$ are invertible.
2. Not a subspace. The sum $\begin{pmatrix} a+b & 2 \\ 2 & a+b \end{pmatrix}$ is not of the required form, and the zero matrix is not in the set either.
3. Subspace. It contains the zero matrix and is closed under addition and scalar multiplication: sums and scalar multiples of diagonal matrices stay diagonal.
4. Subspace. $M^{2\times2}$ is the improper subspace of itself, nonempty and closed under both operations.
5. Subspace. The set $\{0\}$ is the trivial subspace: it contains the zero matrix, and $0 + 0 = 0$ and $k0 = 0$.
