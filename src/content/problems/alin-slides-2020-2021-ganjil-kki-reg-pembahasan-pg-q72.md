---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q72"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 12
question_label: "12"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 24)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected and False is highlighted as the corrected answer."
---

## Problem

Jika $A$ dapat didiagonalkan, maka $A$ dapat dinyatakan sebagai hasil kali matriks-matriks elementer.

## Hint

A product of elementary matrices is always invertible. Look for a diagonalizable matrix that is not.

## Solution

The statement is **False**. Every elementary matrix is invertible, so a product of elementary matrices is invertible. But a diagonalizable matrix need not be invertible: the zero matrix is diagonalizable (it is already diagonal) and it is not a product of elementary matrices. Conversely, every invertible matrix is a product of elementary matrices, whether or not it is diagonalizable.
