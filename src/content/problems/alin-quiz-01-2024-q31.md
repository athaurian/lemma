---
id: "alin-quiz-01-2024-q31"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 31
question_label: "31"
points: 1
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$A\\mathbf{x} = \\mathbf{b}$ konsisten dengan satu solusi untuk setiap $\\mathbf{b}$"
  - key: "b"
    text: "$A\\mathbf{x} = \\mathbf{0}$ mempunyai solusi trivial"
  - key: "c"
    text: "Bentuk eselon baris tereduksi dari $A$ adalah $I$"
  - key: "d"
    text: "$A$ dapat dinyatakan sebagai hasil kali matriks-matriks elementer"
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 24)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 24)"
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini pernyataan tentang matriks persegi $A$ yang TIDAK ekuivalen dengan: $A$ mempunyai inverse adalah

## Hint

Every homogeneous system has the trivial solution. The key property is having no other solution.

## Solution

For an invertible $A$ the statements a, c and d are all equivalent characterizations:

- a. $A\mathbf{x} = \mathbf{b}$ has the unique solution $A^{-1}\mathbf{b}$ for every $\mathbf{b}$.
- c. The RREF of an invertible matrix is $I$.
- d. An invertible matrix is a product of elementary matrices.

Option b is not equivalent: every homogeneous system $A\mathbf{x} = \mathbf{0}$ has the trivial solution, even when $A$ is singular. The equivalent property is "hanya mempunyai solusi trivial". The correct choice is b.

## Rubric Notes

Moodle review: Question 31, Correct (1.00/1.00). Accepted answer: $A\mathbf{x} = \mathbf{0}$ mempunyai solusi trivial.
