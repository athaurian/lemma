---
id: 'alin-uas-pilgan-uas-searchable-q31'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 31
question_label: "31"
points: 1
language: "id"
topics:
  - 'matrix-algebra'
  - 'determinants'
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$A$ mempunyai nilai eigen selain $0$.'
  - key: 'b'
    text: '$A$ dapat didiagonalkan'
  - key: 'c'
    text: '$(\operatorname{Col}(A))^\perp = \mathbf{0}$'
  - key: 'd'
    text: 'Jika $A$ adalah matriks standar transformasi linear $T$, maka $T$ isomorfisma.'
correct_choice:
  - 'b'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 10)'
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini kalimat yang ekuivalen dengan 'A mempunyai inverse.', **kecuali**...

## Hint

Invertibility is about a nonzero determinant. Diagonalizability is a separate property.

## Solution

For an $n \times n$ matrix, $A$ is invertible if and only if:

- **a** all its eigenvalues are nonzero, equivalently none equals $0$ (the determinant is the product of the eigenvalues).
- **c** $(\operatorname{Col}(A))^\perp = \mathbf{0}$, because $\operatorname{Col}(A) = R^n$ exactly when $A$ is invertible.
- **d** its standard linear map $T(\mathbf{x}) = A\mathbf{x}$ is an isomorphism.

- **b** is not equivalent: $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ is invertible but not diagonalizable, while $\operatorname{diag}(1,0)$ is diagonalizable but singular.

The answer is **b**.
