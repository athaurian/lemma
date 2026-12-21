---
id: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum dan Subruang (Materi Ajar 5_1, Januari 2023)"
paper_slug: "alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1"
question_number: 14
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-16-materi-ajar-5-1-rvusubruang-januari-2023-1-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/16_Materi Ajar 5_1 RVUSubruang Januari 2023 (1).pdf (p. 57)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Ruang Vektor Umum deck. The slide prints no visible answer, only two hidden '(+) tidak tertutup' labels next to the first two items."
  - "Academic year and term are not printed on the slides."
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

1. Not a subspace. The zero matrix has no inverse, so the set has no zero element, and even two invertible matrices can add to a singular one: with $I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, $I + (-I) = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ has determinant $0$.
2. Not a subspace. The zero matrix is not of the form $\begin{pmatrix} a & 1 \\ 1 & a \end{pmatrix}$, and the sum of two such matrices has off-diagonal entries $2$:
   $$\begin{pmatrix} a & 1 \\ 1 & a \end{pmatrix} + \begin{pmatrix} b & 1 \\ 1 & b \end{pmatrix} = \begin{pmatrix} a + b & 2 \\ 2 & a + b \end{pmatrix},$$
   which is never of the form $\begin{pmatrix} c & 1 \\ 1 & c \end{pmatrix}$.
3. Subspace. It contains $\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$, and sums and scalar multiples of diagonal matrices stay diagonal.
4. Subspace. $M^{2\times2}$ is the improper subspace of itself: it is nonempty and closed under both operations.
5. Subspace. The set $\{0\}$ contains the zero matrix, and $0 + 0 = 0$ and $k0 = 0$.
