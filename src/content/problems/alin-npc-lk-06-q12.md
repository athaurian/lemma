---
id: "alin-npc-lk-06-q12"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 12
question_label: "C6"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Terdapat matriks persegi $C$ yang memenuhi $B = CAC^{-1}$'
  - key: "b"
    text: 'Terdapat $n$ vektor eigen dari $B$ yang bebas linear'
  - key: "c"
    text: '$\det(B)$ sama dengan hasil kali semua entri diagonal utama matriks $A$'
  - key: "d"
    text: 'Jika $A$ dan $B$ memiliki invers, maka $A^{-1}$ dan $B^{-1}$ saling similar'
  - key: "e"
    text: 'Untuk setiap nilai eigen $a$, matriks $A$ dan $B$ memiliki vektor eigen yang sama'
correct_choice: "e"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-06-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 7)"
rubric_files: []
has_diagram: false
---

## Problem

Misalkan $A$ dan $B$ adalah dua matriks persegi berukuran $n \times n$ yang similar. Jika diketahui $A$ adalah matriks diagonal, maka pernyataan berikut yang belum tentu benar adalah...

a. Terdapat matriks persegi $C$ yang memenuhi $B = CAC^{-1}$

b. Terdapat $n$ vektor eigen dari $B$ yang bebas linear

c. $\det(B)$ sama dengan hasil kali semua entri diagonal utama matriks $A$

d. Jika $A$ dan $B$ memiliki invers, maka $A^{-1}$ dan $B^{-1}$ saling similar

e. Untuk setiap nilai eigen $a$, matriks $A$ dan $B$ memiliki vektor eigen yang sama

## Hint

Similarity preserves the characteristic polynomial and diagonalizability, but it transforms eigenspaces by the change-of-basis matrix.

## Solution

Since $A$ and $B$ are similar, $B = C A C^{-1}$ for some invertible $C$.

- **a is true:** this is the definition of similarity, with $C$ the change-of-basis matrix.
- **b is true:** $A$ is diagonal, hence diagonalizable, and similarity preserves diagonalizability. So $B$ has $n$ linearly independent eigenvectors.
- **c is true:** $\det(B) = \det(A)$, and for a diagonal matrix the determinant is the product of the diagonal entries.
- **d is true:** if $A$ and $B$ are invertible, then $B^{-1} = (CAC^{-1})^{-1} = CA^{-1}C^{-1}$, so $A^{-1}$ and $B^{-1}$ are similar.
- **e need not be true:** eigenvectors are not preserved by similarity, only carried along by $C$. For example $A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$ are similar via the swap matrix, but the eigenvector for eigenvalue $1$ is $e_1$ for $A$ and $e_2$ for $B$.

Therefore the correct choice is **e**.
