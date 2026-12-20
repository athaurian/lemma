---
id: 'alin-uas-pilgan-uas-searchable-q47'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 47
question_label: "47"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
  - 'matrix-algebra'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$\operatorname{Rank}(A) = \operatorname{rank}(D)$'
  - key: 'b'
    text: '$\operatorname{Rank}(D) = \operatorname{rank}(P)$'
  - key: 'c'
    text: 'Matriks $D$ bersifat tunggal'
  - key: 'd'
    text: '$\operatorname{Rank}(A) = \operatorname{rank}(P)$'
correct_choice:
  - 'a'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 15)'
rubric_files: []
has_diagram: false
---

## Problem

$A_{n \times n}$ dapat didiagonalkan oleh $P$ menjadi matriks $D$, maka...

## Hint

$A = PDP^{-1}$ with $P$ invertible. Similar matrices share rank, but $P$ itself is invertible.

## Solution

If $A = PDP^{-1}$ with $P$ invertible, then $A$ and $D$ are similar.

- **a** is true: multiplication by the invertible matrix $P$ does not change rank, so $\operatorname{rank}(A) = \operatorname{rank}(D)$.
- **b** and **d** are false in general: $P$ is invertible, so $\operatorname{rank}(P) = n$, while $D$ can be singular.
- **c** is false: $D$ depends on the order of the eigenvalues on the diagonal, so it is not unique.

The answer is **a**.
