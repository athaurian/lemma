---
id: "alin-uas-jawab-pg-uas-1-q01"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 1
question_label: "1"
points: 1
language: "id"
topics:
  - "linear-systems"
  - "determinants"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 1)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 1)"
has_diagram: false
---

## Problem

Setiap persamaan normal dapat diselesaikan dengan Aturan Cramer karena matriks koefisiennya persegi.

## Hint

Cramer's rule needs the coefficient matrix to be invertible, not merely square.

## Solution

The statement is **False**. The normal equations $A^T A\mathbf{x} = A^T\mathbf{b}$ do have a square coefficient matrix $A^T A$, but Cramer's rule applies only when $\det(A^T A) \neq 0$. When the columns of $A$ are linearly dependent, $A^T A$ is singular and the normal equations have infinitely many solutions. For example, with $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ the normal equations reduce to $2x + 2y = b_1 + b_2$, which has infinitely many solutions.

## Rubric Notes

Source markings: the answer **False** is highlighted, and the saved answer is True. Handwritten note in the source: bisa jadi penyelesaiannya lebih dari satu, jadi gabisa pake cramer.
