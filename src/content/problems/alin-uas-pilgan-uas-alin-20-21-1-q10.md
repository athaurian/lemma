---
id: "alin-uas-pilgan-uas-alin-20-21-1-q10"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 10
question_label: "10"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Vektor-vektor eigen dari $A$ merupakan basis dari $R^n$'
  - key: "b"
    text: 'Bila $A$ memiliki invers, $A^{-1}$ dan $A^T$ juga dapat didiagonalkan'
  - key: "c"
    text: 'Untuk suatu $k$ bilangan nyata, $A + kI$ juga dapat didiagonalkan'
  - key: "d"
    text: '$A$ memiliki $n$ nilai eigen berbeda'
correct_choice:
  - "d"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diketahui bahwa matriks persegi $A$ dapat didiagonalkan. Maka pernyataan berikut ini selalu bernilai benar, **kecuali**...

## Hint

Diagonalizable means there is a basis of eigenvectors. It says nothing about how many distinct eigenvalues there are.

## Solution

$A$ is diagonalizable, say $A = PDP^{-1}$ with $D$ diagonal.

- **a** is true: the columns of $P$ are $n$ linearly independent eigenvectors of $A$, hence a basis of $R^n$.
- **b** is true: if $A$ is invertible then $A^{-1} = PD^{-1}P^{-1}$ is diagonalizable, and $A^T = (P^{-1})^T D P^T$ is diagonalizable too.
- **c** is true: $A + kI = P(D + kI)P^{-1}$, and $D + kI$ is diagonal.
- **d** is not always true: $A = I$ is diagonalizable but has the single eigenvalue $1$ with multiplicity $n$.

The exception is **d**.
