---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q66"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 6
question_label: "6"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Multiplisitas aljabar untuk setiap nilai eigen adalah 1.'
  - key: "b"
    text: 'Multiplisitas geometri setiap nilai eigen sama dengan multiplisitas aljabarnya'
  - key: "c"
    text: '$A$ dapat didiagonalkan'
  - key: "d"
    text: '$A$ memiliki invers'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: a is selected and d is highlighted as the intended answer."
  - "The item is flawed: with eigenvalues 1, -1, -2 all four options are actually true, including d, since det(A) = 2."
---

## Problem

Jika $A$ matriks berordo $3 \times 3$ mempunyai nilai-nilai eigen $1, -1$ dan $-2$, maka dapat disimpulkan pernyataan berikut benar, **kecuali**...

a. Multiplisitas aljabar untuk setiap nilai eigen adalah 1.

b. Multiplisitas geometri setiap nilai eigen sama dengan multiplisitas aljabarnya

c. $A$ dapat didiagonalkan

d. $A$ memiliki invers

## Hint

Three distinct eigenvalues fill the whole $3 \times 3$ matrix. Check the determinant against the product of the eigenvalues.

## Solution

For a $3 \times 3$ matrix with three distinct eigenvalues $1, -1, -2$:

- a. is true: each algebraic multiplicity is 1.
- b. is true: each geometric multiplicity is also 1.
- c. is true: three linearly independent eigenvectors exist.
- d. is true: $\det(A) = (1)(-1)(-2) = 2 \neq 0$, so $A$ is invertible.

All four statements are true as printed, so the item has no valid exception. The source highlights **d** as the intended answer.

## Rubric Notes

Source markings: the saved answer is a and d is highlighted. No official rubric exists.
