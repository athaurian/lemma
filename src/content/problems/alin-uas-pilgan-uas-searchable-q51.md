---
id: 'alin-uas-pilgan-uas-searchable-q51'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 51
question_label: "51"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
  - 'determinants'
difficulty: 3
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$A$ memiliki 2 nilai Eigen berbeda'
  - key: 'b'
    text: 'Multiplisitas aljabar untuk nilai Eigen 3 sama dengan multiplisitas geometrinya'
  - key: 'c'
    text: '$A$ dapat didiagonalisasi'
  - key: 'd'
    text: '$\operatorname{Det}(A + I) = 0$'
correct_choice:
  - 'c'
verification: 'computed-verified'
verification_script: 'pipeline/verify/alin-uas-pilgan-uas-searchable-q51.py'
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 16)'
rubric_files: []
has_diagram: false
---

## Problem

Diberikan $A = \begin{pmatrix} 1 & 2 & 1 \\ 1 & 0 & 2 \\ 1 & 1 & 0 \end{pmatrix}$, pernyataan berikut ini bernilai benar, **kecuali**...

## Hint

Compute the characteristic polynomial. Then compare the eigenspace dimension of the repeated eigenvalue with its algebraic multiplicity.

## Solution

Compute the characteristic polynomial:

$$\det(A - \lambda I) = -\lambda^3 + \lambda^2 + 5\lambda + 3 = -(\lambda - 3)(\lambda + 1)^2.$$

The eigenvalues are $3$ (simple) and $-1$ (double).

- **a** is true: exactly two distinct eigenvalues, $3$ and $-1$.
- **b** is true: for the simple eigenvalue $3$, geometric and algebraic multiplicities are both $1$.
- **d** is true: $-1$ is an eigenvalue, so $\det(A + I) = \det(A - (-1)I) = 0$.
- **c** is false: $A + I = \begin{pmatrix} 2 & 2 & 1 \\ 1 & 1 & 2 \\ 1 & 1 & 1 \end{pmatrix}$ has rank $2$, so $\dim E_{-1} = 3 - 2 = 1 < 2$. With too few eigenvectors, $A$ is not diagonalizable.

The answer is **c**.
