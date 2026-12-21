---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q70"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 10
question_label: "10"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Vektor-vektor eigen dari $A$ merupakan basis dari $R^{n}$'
  - key: "b"
    text: 'Bila $A$ memiliki invers, $A^{-1}$ dan $A^{T}$ juga dapat didiagonalkan'
  - key: "c"
    text: 'Untuk suatu $k$ bilangan nyata, $A + kI$ juga dapat didiagonalkan'
  - key: "d"
    text: '$A$ memiliki $n$ nilai eigen berbeda'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 24)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: c is selected and d is highlighted as the intended answer."
---

## Problem

Diketahui bahwa matriks persegi $A$ dapat didiagonalkan. Maka pernyataan berikut ini selalu bernilai benar, **kecuali**...

a. Vektor-vektor eigen dari $A$ merupakan basis dari $R^{n}$

b. Bila $A$ memiliki invers, $A^{-1}$ dan $A^{T}$ juga dapat didiagonalkan

c. Untuk suatu $k$ bilangan nyata, $A + kI$ juga dapat didiagonalkan

d. $A$ memiliki $n$ nilai eigen berbeda

## Hint

Diagonalizable means there are $n$ linearly independent eigenvectors, not that the eigenvalues are distinct.

## Solution

- a. is true: diagonalizability gives a basis of $R^{n}$ made of eigenvectors.
- b. is true: if $A = PDP^{-1}$ is invertible, then $A^{-1} = PD^{-1}P^{-1}$ is diagonalizable, and $A^{T} = (P^{-1})^{T}DP^{T}$ is too.
- c. is true: $A$ and $A + kI$ share the same eigenvectors, so $A + kI$ is diagonalizable.
- d. is not always true: $A = I$ is diagonalizable but has only one eigenvalue, $1$, with multiplicity $n$.

The answer is **d**.
