---
id: "alin-npc-lk-06-q13"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 13
question_label: "C7"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-06-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 8)"
rubric_files: []
has_diagram: false
---

## Problem

$A$ dan $B$ adalah dua matriks similar, maka $A$ dapat diubah menjadi $B$ dengan menerapkan operasi baris elementer.

## Hint

Row operations preserve the null space. Does similarity?

## Solution

**SALAH.** Similarity and row equivalence are different relations. Elementary row operations are left multiplication by an invertible matrix, $A \mapsto EA$, so they preserve the null space (and the row space). Similarity is $B = P^{-1}AP$, which generally mixes rows and columns, and it does not preserve the null space.

Counterexample:

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} = P^{-1}AP, \quad P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$

The matrices are similar, but $\operatorname{Null}(A) = \operatorname{span}\{e_2\}$ while $\operatorname{Null}(B) = \operatorname{span}\{e_1\}$. Since row operations preserve the null space, $A$ cannot be transformed into $B$ by elementary row operations.
