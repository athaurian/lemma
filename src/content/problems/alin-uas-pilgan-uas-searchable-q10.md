---
id: 'alin-uas-pilgan-uas-searchable-q10'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 10
question_label: "10"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
  - 'matrix-algebra'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Vektor-vektor eigen dari $A$ merupakan basis dari $R^n$'
  - key: 'b'
    text: 'Bila $A$ memiliki invers, $A^{-1}$ dan $A^T$ juga dapat didiagonalkan'
  - key: 'c'
    text: 'Untuk suatu $k$ bilangan nyata, $A + kI$ juga dapat didiagonalkan'
  - key: 'd'
    text: '$A$ memiliki $n$ nilai eigen berbeda'
correct_choice:
  - 'd'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 4)'
rubric_files: []
has_diagram: false
---

## Problem

Diketahui bahwa matriks persegi $A$ dapat didiagonalkan. Maka pernyataan berikut ini selalu bernilai benar, **kecuali**...

## Hint

Diagonalizability guarantees a basis of eigenvectors, not distinct eigenvalues.

## Solution

If $A = PDP^{-1}$ with $D$ diagonal, then:

- **a** is true in the intended sense: the columns of $P$ are $n$ linearly independent eigenvectors, so they form a basis of $R^n$.
- **b** is true: $A^{-1} = PD^{-1}P^{-1}$ and $A^T = (P^{-1})^T D P^T$ are also diagonalizable.
- **c** is true: $A + kI = P(D + kI)P^{-1}$ and $D + kI$ is diagonal.
- **d** can fail: $A = I$ is diagonalizable with the single eigenvalue $1$ repeated $n$ times. Diagonalizability does not force distinct eigenvalues.

The answer is **d**.
