---
id: "alin-uas-jawab-pg-uas-1-q47"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 47
question_label: "47"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "$\\operatorname{Rank}(A) = \\operatorname{rank}(D)$"
  - key: "b"
    text: "$\\operatorname{Rank}(D) = \\operatorname{rank}(P)$"
  - key: "c"
    text: "Matriks $D$ bersifat tunggal"
  - key: "d"
    text: "$\\operatorname{Rank}(A) = \\operatorname{rank}(P)$"
correct_choice: "a"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 15)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 15)"
has_diagram: false
audit_notes:
  - "No key marking. The answer was derived and it agrees with the saved answer."
---

## Problem

$A_{n \times n}$ dapat didiagonalkan oleh $P$ menjadi matriks $D$, maka...

a. $\operatorname{Rank}(A) = \operatorname{rank}(D)$

b. $\operatorname{Rank}(D) = \operatorname{rank}(P)$

c. Matriks $D$ bersifat tunggal

d. $\operatorname{Rank}(A) = \operatorname{rank}(P)$

## Hint

$A$ and $D$ are similar, and rank is preserved under similarity.

## Solution

The answer is **a**. Here $A = PDP^{-1}$ with $P$ invertible, so $A$ and $D$ are similar and have the same rank. Statement c is false because $D$ depends on the order of the eigenvalues, and b and d would force $\operatorname{rank}(D) = n$, which fails when $A$ is singular.

## Rubric Notes

Source markings: no highlight, the saved answer is a.
