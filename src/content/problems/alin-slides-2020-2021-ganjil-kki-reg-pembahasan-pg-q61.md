---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q61"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 1
question_label: "1"
points: 1
language: "id"
topics:
  - "linear-systems"
  - "determinants"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected, False is the corrected answer. Handwritten note: bisa jadi penyelesaiannya lebih dari satu, jadi gabisa pake cramer."
---

## Problem

Setiap persamaan normal dapat diselesaikan dengan Aturan Cramer karena matriks koefisiennya persegi.

## Hint

Cramer's rule needs the coefficient matrix to be invertible, not merely square.

## Solution

The statement is **False**. The normal equations $A^{T}A\mathbf{x} = A^{T}\mathbf{b}$ do have a square coefficient matrix $A^{T}A$, but Cramer's rule applies only when $\det(A^{T}A) \neq 0$. When the columns of $A$ are linearly dependent, $A^{T}A$ is singular and the normal equations have infinitely many solutions. For example, with $A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ the normal equations reduce to $2x + 2y = b_{1} + b_{2}$, which has infinitely many solutions.

## Rubric Notes

Source markings: the saved answer is True, and False is highlighted with the note 'bisa jadi penyelesaiannya lebih dari satu, jadi gabisa pake cramer' (there can be more than one solution, so Cramer does not apply).
