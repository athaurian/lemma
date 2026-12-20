---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-5 (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve"
question_number: 3
question_label: "03"
points: null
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
rubric_files: []
has_diagram: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (NVE).pdf (p. 10)"
---

## Problem

Diketahui bahwa $A$ dapat didiagonalkan, maka $A$ mempunyai inverse.

## Hint

A diagonal matrix is invertible exactly when none of its diagonal entries is zero. Can a diagonalizable matrix have a zero eigenvalue?

## Solution

**Salah** (false). Diagonalizable does not imply invertible.

Counterexample:

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}.$$

Its eigenvalues are $1$ and $0$, two distinct values for a $2 \times 2$ matrix, so by Theorem 7.6 $A$ is diagonalizable (it is already diagonal). However $\det(A) = 0$, hence $A$ has no inverse.

In general, if $A = PDP^{-1}$ with $D$ diagonal, then $\det(A) = \det(D)$, the product of the eigenvalues. Hence $A$ is invertible if and only if no eigenvalue of $A$ is zero. Diagonalizability says nothing about this.
