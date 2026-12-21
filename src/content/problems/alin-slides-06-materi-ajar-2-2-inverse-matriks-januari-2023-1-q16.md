---
id: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Inverse Matriks (Materi Ajar 2_2, Jan 2023)"
paper_slug: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1"
question_number: 16
question_label: "Latihan 7: bagian 3-4"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/06_Materi Ajar 2-2_Inverse Matriks Januari 2023 (1).pdf (p. 42)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 7 (lanjutan)

3. Diberikan spl $Ax = b$, $A$ matriks persegi. Apakah selalu dapat diselesaikan dengan menggunakan inverse matriks koefisien?

4. Jelaskan metode-metode penyelesaian spl yang Anda kuasai dengan baik? Metode mana yang paling baik menurut Anda?

## Hint

For item 3, ask what happens when $A$ is singular. For item 4, compare the methods on the cases they can and cannot handle.

## Solution

3. No. The inverse method works only when the coefficient matrix $A$ is invertible. If $A$ is square but singular, the system may be inconsistent or may have infinitely many solutions. For example, with $A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$, the system $A\mathbf{x} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ has no solution, while $A\mathbf{x} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ has infinitely many. When $A$ is invertible, the system has exactly one solution, $\mathbf{x} = A^{-1}\mathbf{b}$.

4. The methods are row reduction on the augmented matrix (Gaussian elimination with back substitution, or Gauss-Jordan to reduced row echelon form), the inverse matrix method, Cramer's rule, and direct substitution or elimination for small systems. Row reduction is the most general: it handles rectangular and singular coefficient matrices, detects inconsistency, and exposes free variables, so it is the best default. The inverse method is convenient when the same $A$ is used with many right-hand sides, since $A^{-1}$ is computed once. Cramer's rule is neat for very small systems but expensive as the size grows.
