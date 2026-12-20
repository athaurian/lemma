---
id: "alin-uas-pilgan-uas-alin-20-21-1-q03"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 3
question_label: "3"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Himpunan baris-baris $A$ ortonormal.'
  - key: "b"
    text: 'Jika $A$ dapat didiagonalkan, maka $A$ mempunyai $n$ nilai eigen berbeda.'
  - key: "c"
    text: 'Jika $A$ similar dengan suatu matriks diagonal, maka terdapat basis ortonormal dari $R^n$ yang terdiri dari vektor-vektor eigen dari $A$.'
  - key: "d"
    text: 'SPL $A\mathbf{x} = \mathbf{b}$ konsisten dengan solusi tunggal.'
correct_choice:
  - "b"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini pernyataan tentang matriks ortogonal $A_{n \times n}$ yang bisa SALAH adalah...

## Hint

An orthogonal matrix satisfies $A^T A = A A^T = I$. Use this for each claim.

## Solution

$A$ is orthogonal means $A^T A = A A^T = I$, so $A$ is invertible with $A^{-1} = A^T$.

- **a** is true: the rows of $A$ are the columns of $A^T$, and $A^T$ is orthogonal as well, so its columns (the rows of $A$) are orthonormal.
- **c** is true: an orthogonal matrix is normal ($A A^T = A^T A$). If $A$ is similar to a diagonal matrix, it is diagonalizable, and eigenvectors of a normal matrix from different eigenspaces are orthogonal. Normalizing a basis inside each eigenspace (Gram-Schmidt) gives an orthonormal basis of $R^n$ made of eigenvectors of $A$.
- **d** is true: $A$ is invertible, so $A\mathbf{x} = \mathbf{b}$ has the unique solution $\mathbf{x} = A^T\mathbf{b}$ for every $\mathbf{b}$.
- **b** can fail: $A = I$ is orthogonal and diagonalizable, yet every one of its $n$ eigenvalues equals $1$, so it does not have $n$ different eigenvalues.

The statement that can be wrong is **b**.
