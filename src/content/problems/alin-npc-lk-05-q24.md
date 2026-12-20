---
id: "alin-npc-lk-05-q24"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05-rhkd"
question_number: 7
question_label: "C1"
language: "id"
topics:
  - "inner-product-spaces"
  - "determinants"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "Benar"
  - key: "SALAH"
    text: "Salah"
correct_choice: "SALAH"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK5/LK05_RHKD_Rev01_Nov2025.pdf (p. 7)"
rubric_files: []
has_diagram: false
---

## Problem

Setiap persamaan normal dapat diselesaikan dengan Aturan Cramer karena matriks koefisiennya persegi.

**Benar/Salah**

Alasan/penjelasan:

## Hint

Cramer's rule needs a square matrix with a nonzero determinant, not merely a square one.

## Solution

**SALAH.**

The normal equations are $A^{T}A\boldsymbol{x} = A^{T}\boldsymbol{b}$, and $A^{T}A$ is indeed square of order $n$. But Cramer's rule applies only when $\det(A^{T}A) \neq 0$. If the columns of $A$ are linearly dependent, then $A^{T}A$ is singular even though it is square.

Example: for
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}, \qquad A^{T}A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$
the determinant is 0. The normal equations are still consistent (they always are), but they have infinitely many solutions and Cramer's rule cannot be applied. Squareness alone is not enough.
