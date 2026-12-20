---
id: "alin-uas-jawab-pg-uas-1-q06"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 6
question_label: "6"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "Multiplisitas aljabar untuk setiap nilai eigen adalah 1."
  - key: "b"
    text: "Multiplisitas geometri setiap nilai eigen sama dengan multiplisitas aljabarnya"
  - key: "c"
    text: "$A$ dapat didiagonalkan"
  - key: "d"
    text: "$A$ memiliki invers"
correct_choice: "d"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 2)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 2)"
has_diagram: false
audit_notes:
  - "The question is ill-posed: every option is true. The key's d was kept as correct_choice."
---

## Problem

Jika $A$ matriks berordo $3 \times 3$ mempunyai nilai-nilai eigen $1, -1$ dan $-2$, maka dapat disimpulkan pernyataan berikut benar, **kecuali**...

a. Multiplisitas aljabar untuk setiap nilai eigen adalah 1.

b. Multiplisitas geometri setiap nilai eigen sama dengan multiplisitas aljabarnya

c. $A$ dapat didiagonalkan

d. $A$ memiliki invers

## Hint

Three distinct eigenvalues in a $3 \times 3$ matrix already determine the multiplicities, and the determinant is their product.

## Solution

All four statements are in fact true, so the question has no valid exception. With three distinct eigenvalues $1, -1, -2$ in a $3 \times 3$ matrix, each algebraic multiplicity is $1$ (a) and each geometric multiplicity equals it (b), so $A$ is diagonalizable (c). Also $\det(A) = 1 \cdot (-1) \cdot (-2) = 2 \neq 0$, so $A$ is invertible (d). The source key marks **d**, but d is a true statement.

## Rubric Notes

Source markings: **d** is highlighted (the intended answer), the saved answer is a.

[Verification Note: $\det(A) = 2 \neq 0$, so $A$ has an inverse and d is true. Together with a, b and c also being true, no option is a valid "kecuali" answer.]
