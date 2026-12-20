---
id: "alin-uas-jawab-pg-uas-1-q56"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 56
question_label: "56"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$\\operatorname{Det}(aI - A) = 0$"
  - key: "b"
    text: "Terdapat solusi tidak trivial SPL homogen $A\\mathbf{x} = a\\mathbf{x}$"
  - key: "c"
    text: "Terdapat vektor $\\mathbf{x}$ sedemikian hingga $A\\mathbf{x} = a\\mathbf{x}$"
  - key: "d"
    text: "$a$ adalah penyelesaian persamaan karakteristik $\\operatorname{det}(A - aI) = 0$"
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 18)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 18)"
has_diagram: false
---

## Problem

Kalimat berikut ini yang TIDAK ekuivalen dengan '$a$ adalah nilai eigen $A$' adalah...

a. $\operatorname{Det}(aI - A) = 0$

b. Terdapat solusi tidak trivial SPL homogen $A\mathbf{x} = a\mathbf{x}$

c. Terdapat vektor $\mathbf{x}$ sedemikian hingga $A\mathbf{x} = a\mathbf{x}$

d. $a$ adalah penyelesaian persamaan karakteristik $\operatorname{det}(A - aI) = 0$

## Hint

One of the statements omits the condition that the eigenvector must be nonzero.

## Solution

The answer is **c**. It is satisfied by $\mathbf{x} = \mathbf{0}$ for every scalar $a$, so it does not characterize eigenvalues. Statement b adds the nontrivial-solution condition, and a and d are the characteristic-equation criterion ($\det(aI - A) = (-1)^n \det(A - aI)$).

## Rubric Notes

Source markings: **c** is highlighted (the intended answer), the saved answer is d.
