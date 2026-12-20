---
id: "alin-uas-jawab-pg-uas-1-q03"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 3
question_label: "3"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Himpunan baris-baris $A$ ortonormal."
  - key: "b"
    text: "Jika $A$ dapat didiagonalkan, maka $A$ mempunyai $n$ nilai eigen berbeda."
  - key: "c"
    text: "Jika $A$ similar dengan suatu matriks diagonal, maka terdapat basis ortonormal dari $R^n$ yang terdiri dari vektor-vektor eigen dari $A$."
  - key: "d"
    text: "SPL $A\\mathbf{x} = \\mathbf{b}$ konsisten dengan solusi tunggal."
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 1)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 1)"
has_diagram: false
---

## Problem

Berikut ini pernyataan tentang matriks ortogonal $A_{n \times n}$ yang bisa SALAH adalah...

a. Himpunan baris-baris $A$ ortonormal.

b. Jika $A$ dapat didiagonalkan, maka $A$ mempunyai $n$ nilai eigen berbeda.

c. Jika $A$ similar dengan suatu matriks diagonal, maka terdapat basis ortonormal dari $R^n$ yang terdiri dari vektor-vektor eigen dari $A$.

d. SPL $A\mathbf{x} = \mathbf{b}$ konsisten dengan solusi tunggal.

## Hint

An orthogonal matrix can have repeated eigenvalues, so diagonalizability does not force all eigenvalues to be distinct.

## Solution

The answer is **b**. Statement b can be false: $A = I_n$ is orthogonal and diagonalizable, but it has the single eigenvalue $1$ with multiplicity $n$, not $n$ distinct eigenvalues. The other statements always hold for an orthogonal matrix: its rows are orthonormal (a), it is orthogonally diagonalizable over $R$ by the spectral theorem (c), and it is invertible, so $A\mathbf{x} = \mathbf{b}$ has the unique solution $\mathbf{x} = A^T\mathbf{b}$ (d).

## Rubric Notes

Source markings: **b** is highlighted (the intended answer), the saved answer is a.
