---
id: "alin-uas-jawab-pg-uas-1-q10"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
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
    text: "Vektor-vektor eigen dari $A$ merupakan basis dari $R^n$"
  - key: "b"
    text: "Bila $A$ memiliki invers, $A^{-1}$ dan $A^T$ juga dapat didiagonalkan"
  - key: "c"
    text: "Untuk suatu $k$ bilangan nyata, $A + kI$ juga dapat didiagonalkan"
  - key: "d"
    text: "$A$ memiliki $n$ nilai eigen berbeda"
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 4)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 4)"
has_diagram: false
---

## Problem

Diketahui bahwa matriks persegi $A$ dapat didiagonalkan. Maka pernyataan berikut ini selalu bernilai benar, **kecuali**...

a. Vektor-vektor eigen dari $A$ merupakan basis dari $R^n$

b. Bila $A$ memiliki invers, $A^{-1}$ dan $A^T$ juga dapat didiagonalkan

c. Untuk suatu $k$ bilangan nyata, $A + kI$ juga dapat didiagonalkan

d. $A$ memiliki $n$ nilai eigen berbeda

## Hint

Diagonalizable gives a basis of eigenvectors, but repeated eigenvalues are allowed.

## Solution

The answer is **d**. $A = I_n$ is diagonalizable but has only the eigenvalue $1$, so diagonalizability does not force $n$ distinct eigenvalues. The other statements hold: a basis of eigenvectors exists (a), $A^{-1}$ and $A^T$ inherit a diagonalization from $A$ (b), and $A + kI$ has the same eigenvectors with eigenvalues shifted by $k$ (c).

## Rubric Notes

Source markings: **d** is highlighted (the intended answer), the saved answer is c.
