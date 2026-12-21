---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q63"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 3
question_label: "3"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: 'Himpunan baris-baris $A$ ortonormal.'
  - key: "b"
    text: 'Jika $A$ dapat didiagonalkan, maka $A$ mempunyai $n$ nilai eigen berbeda.'
  - key: "c"
    text: 'Jika $A$ similar dengan suatu matriks diagonal, maka terdapat basis ortonormal dari $R^{n}$ yang terdiri dari vektor-vektor eigen dari $A$.'
  - key: "d"
    text: 'SPL $Ax = \mathbf{b}$ konsisten dengan solusi tunggal.'
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: a is selected and b is highlighted as the corrected answer. Handwritten note: bisa jadi nilai eigen yang berbeda < n, tetapi multiplisitas geo = multiplisitas alj."
---

## Problem

Berikut ini pernyataan tentang matriks ortogonal $A_{n \times n}$ yang bisa SALAH adalah...

a. Himpunan baris-baris $A$ ortonormal.

b. Jika $A$ dapat didiagonalkan, maka $A$ mempunyai $n$ nilai eigen berbeda.

c. Jika $A$ similar dengan suatu matriks diagonal, maka terdapat basis ortonormal dari $R^{n}$ yang terdiri dari vektor-vektor eigen dari $A$.

d. SPL $Ax = \mathbf{b}$ konsisten dengan solusi tunggal.

## Hint

An orthogonal matrix satisfies $A^{T}A = I$. Test every statement on the identity matrix.

## Solution

For an orthogonal matrix $A$, $A^{T}A = I$, so $A$ is invertible.

- a. is true: the rows of $A$ are orthonormal by definition.
- d. is true: $A$ is invertible, so $Ax = \mathbf{b}$ has exactly one solution for every $\mathbf{b}$.
- c. is true when $A$ is diagonalizable over $R$: $A$ is normal, so its eigenspaces are mutually orthogonal and the eigenvectors can be chosen orthonormal.
- b. can be wrong: $A = I$ is orthogonal and diagonalizable, but all its $n$ eigenvalues equal 1. The theorem runs the other way (distinct eigenvalues imply diagonalizability).

The answer is **b**.

## Rubric Notes

Source markings: the saved answer is a, and b is highlighted with the note 'bisa jadi nilai eigen yang berbeda < n, tetapi multiplisitas geo = multiplisitas alj' (there may be fewer than n distinct eigenvalues, but geometric multiplicity equals algebraic multiplicity).
