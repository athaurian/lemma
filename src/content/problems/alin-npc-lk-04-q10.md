---
id: "alin-npc-lk-04-q10"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 10
question_label: "C4"
points: 3
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK4/LK4_NVE_Rev01_Mei2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika $A$ adalah matriks dengan persamaan karakteristik $(\lambda - 1)(\lambda - 2)^{3}(\lambda + 5) = 0$, maka multiplisitas geometri dari nilai eigen $2$ sama dengan multiplisitas aljabarnya.

## Hint

The exponent gives the algebraic multiplicity. The geometric multiplicity is the dimension of the eigenspace, which can be smaller.

## Solution

**SALAH.** From the characteristic polynomial, the algebraic multiplicity of $\lambda = 2$ is $3$. The geometric multiplicity is $\dim Null(A - 2I)$, which can be $1$, $2$, or $3$, and is not forced to equal $3$.

A counterexample is

$$A = \begin{bmatrix} 2 & 1 & 0 & 0 & 0 \\ 0 & 2 & 1 & 0 & 0 \\ 0 & 0 & 2 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & -5 \end{bmatrix},$$

a block diagonal matrix with blocks $J_{3}(2)$, $[1]$, and $[-5]$. Its characteristic polynomial is $(\lambda - 2)^{3}(\lambda - 1)(\lambda + 5)$. But $A - 2I$ has rank $4$ (two pivot rows in the Jordan block and one in each of the other blocks), so

$$\dim Null(A - 2I) = 5 - 4 = 1.$$

Thus the geometric multiplicity is $1$, not $3$.
