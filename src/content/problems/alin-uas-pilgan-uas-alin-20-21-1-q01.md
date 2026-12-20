---
id: "alin-uas-pilgan-uas-alin-20-21-1-q01"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 1
question_label: "1"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "False"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Setiap persamaan normal dapat diselesaikan dengan Aturan Cramer karena matriks koefisiennya persegi.

## Hint

Cramer's rule needs the coefficient matrix to be invertible, not merely square.

## Solution

The normal equations for the least squares problem $A\mathbf{x} = \mathbf{b}$ are

$$A^T A\,\mathbf{x} = A^T \mathbf{b}.$$

The coefficient matrix $A^T A$ is indeed square ($n \times n$), but Cramer's rule also requires $\det(A^T A) \neq 0$. When the columns of $A$ are linearly dependent, $A^T A$ is singular: if $A\mathbf{x} = \mathbf{0}$ with $\mathbf{x} \neq \mathbf{0}$, then $A^T A\mathbf{x} = \mathbf{0}$ as well, so $A^T A$ has a nontrivial null space.

Counterexample: for $A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$,

$$A^T A = \begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix}, \qquad \det(A^T A) = 0,$$

so the normal equations have infinitely many solutions and Cramer's rule cannot be applied. Therefore the statement is **False**.
