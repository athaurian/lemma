---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q64"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 4
question_label: "4"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: 'Dimensi Ruang Eigen $E_{-5}$ adalah 1'
  - key: "b"
    text: 'Multiplisitas aljabar untuk nilai Eigen 1 adalah 2'
  - key: "c"
    text: 'Multiplisitas geometri untuk nilai Eigen 2 sama dengan multiplisitas aljabarnya'
  - key: "d"
    text: '$E_{2}$ adalah subruang di $R^{6}$'
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: d is selected and c is highlighted as the intended answer."
  - "The item is ill-posed: as printed the polynomial has degree 5, so d is false (E_2 is a subspace of R^5), and b is false (the algebraic multiplicity of 1 is 1)."
---

## Problem

$A$ adalah matriks dengan persamaan karakteristik $(\lambda - 1)^{1}(\lambda - 2)^{3}(\lambda + 5) = 0$, maka pernyataan berikut ini bernilai benar, **kecuali**...

a. Dimensi Ruang Eigen $E_{-5}$ adalah 1

b. Multiplisitas aljabar untuk nilai Eigen 1 adalah 2

c. Multiplisitas geometri untuk nilai Eigen 2 sama dengan multiplisitas aljabarnya

d. $E_{2}$ adalah subruang di $R^{6}$

## Hint

Read the algebraic multiplicities straight off the exponents, and remember that the degree of the characteristic polynomial is the size of $A$.

## Solution

- a. is true: the algebraic multiplicity of $-5$ is 1, so $\dim E_{-5} = 1$.
- c. is the intended exception: the algebraic multiplicity of $2$ is $3$, while its geometric multiplicity $\dim E_{2}$ can be $1$, $2$, or $3$, so the equality is not guaranteed.
- b. is false as printed: the algebraic multiplicity of $1$ is $1$, not $2$.
- d. is false as printed: the characteristic polynomial has degree $1 + 3 + 1 = 5$, so $A$ is $5 \times 5$ and $E_{2} \subseteq R^{5}$, not $R^{6}$.

The question has more than one invalid statement. The source highlights **c** as the intended answer.

[Verification Note: The exponent of $(\lambda - 1)$ is $1$, so the algebraic multiplicity of $1$ is $1$. The degree of the characteristic polynomial is $5$, so $E_{2}$ lives in $R^{5}$. Hence b and d are false as well, and the item is ill-posed.]

## Rubric Notes

Source markings: the saved answer is d and c is highlighted. No official rubric exists.
