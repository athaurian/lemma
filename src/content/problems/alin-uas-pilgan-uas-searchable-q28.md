---
id: 'alin-uas-pilgan-uas-searchable-q28'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 28
question_label: "28"
points: 1
language: "id"
topics:
  - 'linear-transformations'
  - 'matrix-algebra'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$T$ adalah surjektif'
  - key: 'b'
    text: '$T$ mempunyai inverse'
  - key: 'c'
    text: '$\operatorname{Kernel}(T) = \{0\}$, $0$ adalah matriks nol berukuran $n \times n$.'
  - key: 'd'
    text: '$\operatorname{Rank}(T) = n$'
correct_choice:
  - 'd'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 9)'
rubric_files: []
has_diagram: false
---

## Problem

Diberikan fungsi $T$ di himpunan semua matriks $n \times n$ yang memetakan matriks ke transposenya, $T : M \to M$ didefinisikan $T(A) = A^T$. Berikut ini yang **bukan** sifat dari $T$ adalah...

## Hint

Transposition is its own inverse on an $n^2$-dimensional space. Compute the rank of $T$ as a linear map on that space.

## Solution

Transposition satisfies $T(T(A)) = (A^T)^T = A$, so $T$ is its own inverse, hence bijective:

- **a** is true: $T$ is surjective (every $B$ equals $T(B^T)$).
- **b** is true: $T^{-1} = T$.
- **c** is true: injectivity gives $\operatorname{Kernel}(T) = \{0\}$.
- **d** is false: $M_{n \times n}$ has dimension $n^2$ and $T$ is an isomorphism, so $\operatorname{Rank}(T) = n^2$, not $n$ (for $n > 1$).

The answer is **d**.
