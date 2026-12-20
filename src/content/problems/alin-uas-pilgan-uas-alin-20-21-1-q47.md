---
id: "alin-uas-pilgan-uas-alin-20-21-1-q47"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 47
question_label: "47"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Rank}(A) = \operatorname{rank}(D)$'
  - key: "b"
    text: '$\operatorname{Rank}(D) = \operatorname{rank}(P)$'
  - key: "c"
    text: 'Matriks $D$ bersifat tunggal'
  - key: "d"
    text: '$\operatorname{Rank}(A) = \operatorname{rank}(P)$'
correct_choice:
  - "a"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A_{n \times n}$ dapat didiagonalkan oleh $P$ menjadi matriks $D$, maka...

## Hint

$A = PDP^{-1}$ with $P$ invertible: multiplication by an invertible matrix preserves rank.

## Solution

Diagonalizable by $P$ means $A = PDP^{-1}$ with $P$ invertible.

- **a** is true: multiplying by the invertible matrices $P$ and $P^{-1}$ does not change rank, so $\operatorname{Rank}(A) = \operatorname{Rank}(D)$.
- **b** is not always true: $\operatorname{Rank}(P) = n$, while $\operatorname{Rank}(D) = \operatorname{Rank}(A)$ can be smaller (for a singular $A$).
- **c** is false: $D$ depends on the order of the eigenvalues (and $P$ on the chosen eigenvectors), so it is not unique.
- **d** is not always true, for the same reason as b.

The answer is **a**.
