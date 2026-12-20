---
id: "alin-uas-pilgan-uas-alin-20-21-1-q31"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 31
question_label: "31"
points: 1
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$A$ mempunyai nilai eigen selain $0$.'
  - key: "b"
    text: '$A$ dapat didiagonalkan'
  - key: "c"
    text: '$(\operatorname{Col}(A))^\perp = \mathbf{0}$'
  - key: "d"
    text: 'Jika $A$ adalah matriks standar transformasi linear $T$, maka $T$ isomorfisma.'
correct_choice:
  - "b"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini kalimat yang ekuivalen dengan ' $A$ mempunyai inverse.', **kecuali**...

## Hint

Invertibility is equivalent to $\det A \neq 0$, to full rank, and to the absence of $0$ as an eigenvalue. Diagonalizability is a different property.

## Solution

For a square matrix $A$, invertibility is equivalent to $\det A \neq 0$, and also to the columns of $A$ spanning $R^n$.

- **a** is equivalent (intended reading: all eigenvalues are nonzero, equivalently $0$ is not an eigenvalue).
- **c** is equivalent: $(\operatorname{Col}(A))^\perp = \{\mathbf{0}\}$ means $\operatorname{Col}(A) = R^n$, that is full rank.
- **d** is equivalent: a linear map is an isomorphism exactly when its standard matrix is invertible.
- **b** is NOT equivalent: $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ is invertible but not diagonalizable, and the zero matrix is diagonalizable but not invertible.

The answer is **b**.
