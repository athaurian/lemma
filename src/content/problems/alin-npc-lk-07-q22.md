---
id: "alin-npc-lk-07-q22"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 11
question_label: "11"
points: 7
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 10)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 10)"
has_diagram: false
---

## Problem

11. Diberikan polinom karakteristik matriks A: $(\lambda+1)^{2}(\lambda+2)(\lambda-1)^{3} = 0$.

a. Tentukan ordo matriks A.

b. Apakah A mempunyai inverse? Jelaskan.

c. Apakah $A$ dapat didiagonalkan? Jelaskan

## Hint

The degree gives the size. For the inverse look at whether $0$ is a root. For diagonalizability compare the information you have (algebraic multiplicities) with what you would need (geometric multiplicities).

## Solution

a. The characteristic polynomial has degree $2 + 1 + 3 = 6$, so $A$ is a $6 \times 6$ matrix.

b. Yes, $A$ has an inverse. The eigenvalues are $-1$, $-2$ and $1$, and $0$ is not among them. Equivalently,
$$\det(A) = (-1)^{2}(-2)(1)^{3} = -2 \neq 0,$$
so $A$ is invertible.

c. Not necessarily. $A$ is diagonalizable if and only if for every eigenvalue the geometric multiplicity equals the algebraic multiplicity. The characteristic polynomial only gives the algebraic multiplicities ($2$ for $\lambda = -1$, $1$ for $\lambda = -2$, $3$ for $\lambda = 1$). The geometric multiplicities could be smaller, so from the characteristic polynomial alone we cannot conclude that $A$ is diagonalizable.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, p. 10), bobot: bagian a 1, bagian b dan c 3, total 7.

- a. Ordo dari matriks $A$ adalah $6 \times 6$ karena polinom karakteristik tersebut berderajat 6.
- b. Suatu matriks akan memiliki invers jika dan hanya jika 0 bukanlah nilai eigen dari matriks tersebut. Oleh karena itu $A$ memiliki invers karena $\lambda = 0$ bukanlah nilai eigen dari $A$.
- c. Matriks $A$ dapat didiagonalkan jika dan hanya jika untuk setiap nilai eigen multiplisitas geometrinya sama dengan multiplisitas aljabarnya. Pada kasus ini belum tentu multiplisitas geometri dari $\lambda = -1$ adalah 2 dan $\lambda = 1$ adalah 3 sehingga belum tentu matriks $A$ dapat didiagonalkan.