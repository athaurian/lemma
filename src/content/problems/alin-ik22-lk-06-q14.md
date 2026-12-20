---
id: "alin-ik22-lk-06-q14"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 14
language: "id"
question_label: "B2"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

$A$ ekuivalen baris dengan $B$, maka $A$ dan $B$ mempunyai nilai eigen yang sama.

## Hint

Row operations preserve the null space and the rank, not the eigenvalues. Try two invertible matrices, both row equivalent to the identity.

## Solution

**SALAH.** Row equivalence means $B = EA$ for an invertible elementary matrix $E$, and multiplying by $E$ changes the eigenvalues in general. Counterexample:

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}.$$

Both are invertible, so both have reduced row echelon form $I_2$ and are row equivalent to each other. But the only eigenvalue of $A$ is $1$, while the eigenvalues of $B$ are $2$ and $1$. Row operations do preserve the row space and the solution set of $Ax = 0$, and they preserve the rank, but not the eigenvalues.
