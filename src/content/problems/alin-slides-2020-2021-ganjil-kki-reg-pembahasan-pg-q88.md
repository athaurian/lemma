---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q88"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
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
    text: '$\operatorname{Kernel}(T) = \{\mathbf{0}\}$, $\mathbf{0}$ adalah matriks nol berukuran $n \times n$.'
  - key: "d"
    text: '$\operatorname{Rank}(T) = n$'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 29)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: a is selected and b is highlighted."
  - "The highlight on b appears to be wrong: transposition is its own inverse. Option d is the one that is not a property, since Rank(T) = n^2 on n x n matrices."
---

## Problem

Diberikan fungsi $T$ di himpunan semua matriks $n \times n$ yang memetakan matriks ke transposenya, $T : M \longrightarrow M$ didefinisikan $T(A) = A^{T}$. Berikut ini yang **bukan** sifat dari $T$ adalah...

a. $T$ adalah surjektif

b. $T$ mempunyai inverse

c. $\operatorname{Kernel}(T) = \{\mathbf{0}\}$, $\mathbf{0}$ adalah matriks nol berukuran $n \times n$.

d. $\operatorname{Rank}(T) = n$

## Hint

Count the dimension of the space of $n \times n$ matrices. Transposition is its own inverse.

## Solution

The space $M$ of $n \times n$ matrices has dimension $n^{2}$.

- a. is a property: for every $B$, $T(B^{T}) = B$.
- b. is a property: $T \circ T$ is the identity, so $T$ is its own inverse.
- c. is a property: $A^{T} = \mathbf{0}$ forces $A = \mathbf{0}$.
- d. is not a property: $T$ is invertible on an $n^{2}$-dimensional space, so $\operatorname{Rank}(T) = n^{2}$, not $n$.

The answer is **d**.
