---
id: "alin-quiz-01-2024-q01"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 1
question_label: "1"
points: 1
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt review export; the printed key is the official answer."
  - "Handwritten red annotations on the page are not part of the problem."
---

## Problem

Jika $A\mathbf{x} = \mathbf{b}$ memiliki hanya penyelesaian trivial, $A$ matriks persegi, maka $A$ mempunyai bentuk eselon baris tereduksi berupa matriks identitas.

## Hint

A square coefficient matrix whose homogeneous system has only the trivial solution is invertible, and invertible matrices reduce to the identity.

## Solution

Since $\mathbf{x} = \mathbf{0}$ is a solution, "hanya penyelesaian trivial" means the system has the unique solution $\mathbf{x} = \mathbf{0}$. In particular $A\mathbf{x} = \mathbf{0}$ has no nonzero solution, so the columns of the square matrix $A$ are linearly independent and $A$ is invertible.

An $n \times n$ invertible matrix has rank $n$, so all $n$ columns are pivot columns and its reduced row echelon form is $I_{n}$. Hence the statement is True.

## Rubric Notes

Moodle review: Question 1, Correct (1.00/1.00). Accepted answer: True.
