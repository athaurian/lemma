---
id: "alin-worksheet-npc-asistensi-prauas-q04"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi PraUAS Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-prauas"
question_number: 4
question_label: "Slide 8"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Himpunan baris-baris $A$ ortonormal'
  - key: "b"
    text: 'Jika $A$ dapat didiagonalkan, maka $A$ mempunyai $n$ nilai eigen berbeda.'
  - key: "c"
    text: 'Jika $A$ similar dengan suatu matriks diagonal, maka terdapat basis ortonormal dari $\mathbb{R}^n$ yang terdiri dari vektor-vektor eigen dari $A$.'
  - key: "d"
    text: 'SPL $Ax = b$ konsisten dengan solusi tunggal.'
correct_choice: "b"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi PraUAS.pdf (pp. 8-9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Canva slide deck with the official answer printed on the following slide. The deck itself is the answer key, and no separate rubric file exists."
  - "Academic year and term are not printed on the slides. They are taken from the archive folder 'Asistensi 2024／2025 Genap'."
---

## Problem

Berikut ini pernyataan tentang matriks ortogonal $A_{n \times n}$ yang bisa SALAH adalah..

a. Himpunan baris-baris $A$ ortonormal

b. Jika $A$ dapat didiagonalkan, maka $A$ mempunyai $n$ nilai eigen berbeda.

c. Jika $A$ similar dengan suatu matriks diagonal, maka terdapat basis ortonormal dari $\mathbb{R}^n$ yang terdiri dari vektor-vektor eigen dari $A$.

d. SPL $Ax = b$ konsisten dengan solusi tunggal.

## Hint

An orthogonal matrix satisfies $A^TA = AA^T = I$. Which statement claims something stronger than diagonalizability guarantees?

## Solution

**Answer: b.** For an orthogonal matrix, $A^TA = AA^T = I$.

- a: true. Orthogonality is exactly the statement that the rows (equivalently, the columns) form an orthonormal set.
- b: can be false, and is the exception. $A = I_n$ with $n \ge 2$ is orthogonal and diagonalizable, yet its only eigenvalue is $1$, not $n$ distinct eigenvalues. Diagonalizability requires a complete set of eigenvectors, not distinct eigenvalues.
- c: true. Orthogonal matrices are normal, so a diagonalizable one has orthogonal eigenspaces, each with an orthonormal basis, and their union is an orthonormal basis of $\mathbb{R}^n$.
- d: true. $A$ is invertible (its inverse is $A^T$), so $Ax = b$ has the unique solution $x = A^Tb$ for every $b$.

## Rubric Notes

Official answer printed on p. 9: Jika A dapat didiagonalkan, maka A mempunyai n nilai eigen berbeda.
