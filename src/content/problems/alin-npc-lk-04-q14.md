---
id: "alin-npc-lk-04-q14"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 14
question_label: "C8"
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

$A$ dan $B$ adalah dua matriks similar, maka $A$ dapat diubah menjadi $B$ dengan menerapkan operasi baris elementer.

## Hint

Row operations preserve the row space. Check whether similarity preserves it.

## Solution

**SALAH.** Elementary row operations preserve the row space of a matrix, but similar matrices need not have the same row space.

Take

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} = P A P^{-1}, \qquad P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$

The matrices are similar. The row space of $A$ is $\operatorname{span}\{(1,0)\}$, while the row space of $B$ is $\operatorname{span}\{(0,1)\}$. Since row operations cannot change the row space, no sequence of elementary row operations turns $A$ into $B$. Indeed, the reduced row echelon forms $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ are different.
