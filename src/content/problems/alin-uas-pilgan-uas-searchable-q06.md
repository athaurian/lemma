---
id: 'alin-uas-pilgan-uas-searchable-q06'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 6
question_label: "6"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
  - 'determinants'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Multiplisitas aljabar untuk setiap nilai eigen adalah $1$.'
  - key: 'b'
    text: 'Multiplisitas geometri setiap nilai eigen sama dengan multiplisitas aljabarnya'
  - key: 'c'
    text: '$A$ dapat didiagonalkan'
  - key: 'd'
    text: '$A$ memiliki invers'
correct_choice:
  - 'd'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 2)'
rubric_files: []
audit_notes:
  - 'Defective item: every option is true for a 3x3 matrix with eigenvalues 1, -1, -2 since det(A) = 2. d is recorded because the source key marks it.'
has_diagram: false
---

## Problem

Jika $A$ matriks berordo $3 \times 3$ mempunyai nilai-nilai eigen $1, -1$ dan $-2$, maka dapat disimpulkan pernyataan berikut benar, **kecuali**...

## Hint

Three distinct eigenvalues of a $3 \times 3$ matrix already settle diagonalizability. The determinant is the product of the eigenvalues.

## Solution

The three eigenvalues $1, -1, -2$ are distinct and $A$ is $3 \times 3$, so each has algebraic multiplicity $1$ and the matrix has three linearly independent eigenvectors.

- **a** is true: every algebraic multiplicity is $1$.
- **b** is true: for distinct eigenvalues both multiplicities are $1$.
- **c** is true: a basis of eigenvectors exists, so $A$ is diagonalizable.
- **d** is also true: $\det A = 1 \cdot (-1) \cdot (-2) = 2 \neq 0$, so $A$ is invertible.

All four statements are true for such $A$, so the item has no false option as printed. The answer **d** follows the source answer key and is recorded here without inventing a counterexample.
