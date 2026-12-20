---
id: 'alin-uas-pilgan-uas-searchable-q57'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 57
question_label: "57"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
  - 'matrix-algebra'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$A^2$ similar dengan $B^2$'
  - key: 'b'
    text: 'jika $A$ dapat didiagonalkan, maka $B$ juga dapat didiagonalkan'
  - key: 'c'
    text: 'jika $A$ mempunyai inverse maka $B$ mempunyai inverse'
  - key: 'd'
    text: 'Untuk suatu nilai eigen $k$, ruang-ruang eigennya sama.'
correct_choice:
  - 'd'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 18)'
rubric_files: []
has_diagram: false
---

## Problem

Diketahui $A$ dan $B$ adalah matriks-matriks persegi berordo $n \times n$ dan $A$ similar dengan $B$, maka pernyataan-pernyataan berikut BENAR **kecuali**...

## Hint

Similar matrices share eigenvalues, but their eigenvectors are related by the change of basis matrix.

## Solution

Let $B = P^{-1}AP$.

- **a** is true: $B^2 = P^{-1}A^2P$.
- **b** is true: $A = QDQ^{-1}$ gives $B = (PQ)D(PQ)^{-1}$.
- **c** is true: $B^{-1} = P^{-1}A^{-1}P$, so $B$ is invertible exactly when $A$ is.
- **d** is false: the eigenspaces satisfy $E_B(k) = P^{-1}E_A(k)$, and these need not be equal. For $A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ and $P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, the eigenspace $E_A(2)$ is spanned by $(0,1)$, while $E_B(2)$ is spanned by $P^{-1}(0,1) = (-1,1)$.

The answer is **d**.
