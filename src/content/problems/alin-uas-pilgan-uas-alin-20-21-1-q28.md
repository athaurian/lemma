---
id: "alin-uas-pilgan-uas-alin-20-21-1-q28"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 28
question_label: "28"
points: 1
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$T$ adalah surjektif'
  - key: "b"
    text: '$T$ mempunyai inverse'
  - key: "c"
    text: '$\operatorname{Kernel}(T) = \{0\}$, $0$ adalah matriks nol berukuran $n \times n$.'
  - key: "d"
    text: '$\operatorname{Rank}(T) = n$'
correct_choice:
  - "d"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan fungsi $T$ di himpunan semua matriks $n \times n$ yang memetakan matriks ke transposenya, $T : M \to M$ didefinisikan $T(A) = A^T$. Berikut ini yang **bukan** sifat dari $T$ adalah...

## Hint

Transposing twice returns the original matrix. Then compute the rank from the dimension of $M$.

## Solution

For every matrix $A$, $(A^T)^T = A$, so $T \circ T = I$: $T$ is its own inverse, hence bijective.

- **a** is a property: for any $B$, $T(B^T) = B$, so $T$ is surjective.
- **b** is a property: $T^{-1} = T$.
- **c** is a property: $T(A) = 0$ means $A^T = 0$, so $A = 0$ and the kernel is $\{0\}$.
- **d** is not a property: the space $M$ of $n \times n$ matrices has dimension $n^2$, and $T$ is an isomorphism, so $\operatorname{Rank}(T) = n^2$, not $n$ (except for $n = 1$).

The answer is **d**.
