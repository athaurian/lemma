---
id: "alin-uas-jawab-pg-uas-1-q04"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 4
question_label: "4"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Dimensi Ruang Eigen $E_{-5}$ adalah 1"
  - key: "b"
    text: "Multiplisitas aljabar untuk nilai Eigen 1 adalah 2"
  - key: "c"
    text: "Multiplisitas geometri untuk nilai Eigen 2 sama dengan multiplisitas aljabarnya"
  - key: "d"
    text: "$E_2$ adalah subruang di $R^6$"
correct_choice: "c"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 2)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 2)"
has_diagram: false
audit_notes:
  - "The source marks c, but b and d are also false as printed. See the Verification Note in Rubric Notes."
---

## Problem

$A$ adalah matriks dengan persamaan karakteristik $(\lambda - 1)^1(\lambda - 2)^3(\lambda + 5) = 0$, maka pernyataan berikut ini bernilai benar, **kecuali**...

a. Dimensi Ruang Eigen $E_{-5}$ adalah 1

b. Multiplisitas aljabar untuk nilai Eigen 1 adalah 2

c. Multiplisitas geometri untuk nilai Eigen 2 sama dengan multiplisitas aljabarnya

d. $E_2$ adalah subruang di $R^6$

## Hint

Read the algebraic multiplicities straight off the exponents, and remember that the degree of the characteristic polynomial is the size of $A$.

## Solution

The key marks **c**. The algebraic multiplicity of $2$ is $3$, and its geometric multiplicity $\dim E_2$ can be $1$, $2$ or $3$, so the equality asserted in c is not guaranteed. As printed, b and d are also false: the algebraic multiplicity of $1$ is $1$ (the exponent is $1$), and the characteristic polynomial has degree $5$, so $A$ is $5 \times 5$ and $E_2 \subseteq R^5$, not $R^6$. The question has more than one invalid statement, and c is the one marked in the source.

## Rubric Notes

Source markings: **c** is highlighted (the intended answer), the saved answer is d.

[Verification Note: The characteristic polynomial has degree $1 + 3 + 1 = 5$, so $A$ is $5 \times 5$ and $E_2$ is a subspace of $R^5$. The algebraic multiplicity of eigenvalue $1$ is $1$, not $2$. Hence b and d are false as well, and the question is ill-posed.]
