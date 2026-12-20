---
id: "alin-quiz-01-2024-q37"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 37
question_label: "37"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$A$ belum tentu mempunyai inverse"
  - key: "b"
    text: "$A\\mathbf{x} = \\mathbf{b}$ belum tentu konsisten meskipun $A\\mathbf{x} = \\mathbf{0}$ konsisten"
  - key: "c"
    text: "$A$ memiliki baris nol atau kolom nol"
  - key: "d"
    text: "Bentuk eselon baris tereduksinya berupa matriks identitas"
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 30)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 30)"
has_diagram: false
has_illegible: false
---

## Problem

$A$ adalah matriks yang dapat ditulis sebagai hasil kali matriks-matriks elementer, maka

## Hint

Elementary matrices are invertible, and so is their product.

## Solution

Every elementary matrix is invertible, so a product of elementary matrices is invertible. Hence $A$ is invertible and its reduced row echelon form is the identity matrix, option d.

Consequently a is false (it does have an inverse), b is false (an invertible $A$ makes $A\mathbf{x} = \mathbf{b}$ consistent for every $\mathbf{b}$), and c is false ($A$ has full rank, so no zero row or column).

## Rubric Notes

Moodle review: Question 37, Correct (1.00/1.00). Accepted answer: Bentuk eselon baris tereduksinya berupa matriks identitas.
