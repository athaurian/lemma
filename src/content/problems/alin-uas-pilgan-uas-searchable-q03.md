---
id: 'alin-uas-pilgan-uas-searchable-q03'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 3
question_label: "3"
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Himpunan baris-baris $A$ ortonormal.'
  - key: 'b'
    text: 'Jika $A$ dapat didiagonalkan, maka $A$ mempunyai $n$ nilai eigen berbeda.'
  - key: 'c'
    text: 'Jika $A$ similar dengan suatu matriks diagonal, maka terdapat basis ortonormal dari $R^n$ yang terdiri dari vektor-vektor eigen dari $A$.'
  - key: 'd'
    text: 'SPL $A\mathbf{x} = \mathbf{b}$ konsisten dengan solusi tunggal.'
correct_choice:
  - 'b'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 1)'
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini pernyataan tentang matriks ortogonal $A_{n \times n}$ yang bisa SALAH adalah...

## Hint

An orthogonal matrix has orthonormal rows. Test each claim on $A = I$.

## Solution

An orthogonal matrix satisfies $A^T A = I$, so $A$ is invertible and its rows (and columns) form an orthonormal set.

- **a** is true: the rows of an orthogonal matrix are orthonormal.
- **b** is the statement that can fail: $A = I$ is orthogonal and diagonalizable, but its only eigenvalue is $1$ (with multiplicity $n$), so it does not have $n$ distinct eigenvalues.
- **c** is true: an orthogonal matrix is normal, so if it is similar to a diagonal matrix it is in fact orthogonally diagonalizable, giving an orthonormal basis of eigenvectors.
- **d** is true: $A$ is invertible, so $A\mathbf{x} = \mathbf{b}$ has the unique solution $\mathbf{x} = A^{-1}\mathbf{b}$ for every $\mathbf{b}$.

The answer is **b**.
