---
id: "alin-uas-jawab-pg-uas-1-q12"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 12
question_label: "12"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 4)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 4)"
has_diagram: false
---

## Problem

Jika $A$ dapat didiagonalkan, maka $A$ dapat dinyatakan sebagai hasil kali matriks-matriks elementer.

## Hint

Every elementary matrix is invertible, so a product of them is invertible.

## Solution

**False.** Each elementary matrix is invertible, so a product of elementary matrices is invertible. But a diagonalizable matrix can be singular: $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ is diagonal, hence diagonalizable, but $\det A = 0$. So it cannot be written as a product of elementary matrices.

## Rubric Notes

Source markings: **False** is highlighted (the intended answer), the saved answer is True.
