---
id: "alin-npc-lk-06-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 9
question_label: "C3"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\det(A) = 0$'
  - key: "b"
    text: 'Multiplisitas aljabar dari setiap nilai eigen $A$ berbeda dengan multiplisitas geometrinya'
  - key: "c"
    text: '$A$ matriks singular'
  - key: "d"
    text: 'SPL $A\mathbf{x} = \mathbf{0}$ memiliki solusi nontrivial'
  - key: "e"
    text: '$A$ dapat didiagonalkan'
correct_choice: "e"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-06-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan sebuah matriks $A$ berukuran $3 \times 3$ dengan persamaan karakteristik $(\lambda - 2)(\lambda - 6)(\lambda - 1) = 0$. Pernyataan yang BENAR terkait dengan hal tersebut adalah...

a. $\det(A) = 0$

b. Multiplisitas aljabar dari setiap nilai eigen $A$ berbeda dengan multiplisitas geometrinya

c. $A$ matriks singular

d. SPL $A\mathbf{x} = \mathbf{0}$ memiliki solusi nontrivial

e. $A$ dapat didiagonalkan

## Hint

The three eigenvalues are the roots of the characteristic equation. Check each option against them, and remember what distinct eigenvalues say about eigenvectors.

## Solution

The roots are $\lambda = 2, 6, 1$, all distinct.

- **a is false:** $\det(A)$ equals the product of the eigenvalues, $2 \cdot 6 \cdot 1 = 12 \neq 0$.
- **b is false:** each eigenvalue has algebraic multiplicity $1$. The geometric multiplicity is at least $1$ and at most the algebraic one, so it is exactly $1$: the two multiplicities are equal.
- **c is false:** $A$ is nonsingular because $\det(A) \neq 0$.
- **d is false:** since $A$ is invertible, $A\mathbf{x} = \mathbf{0}$ has only the trivial solution.
- **e is true:** a $3 \times 3$ matrix with three distinct eigenvalues has three linearly independent eigenvectors, so it is diagonalizable.

Therefore the correct choice is **e**.
