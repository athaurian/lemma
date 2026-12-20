---
id: "alin-ik22-lk-06-q13"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 13
language: "id"
question_label: "B1"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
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

$A$ adalah matriks nxn yang tidak mempunyai inverse, maka satu-satunya nilai eigen dari $A$ adalah $0$.

## Hint

A singular matrix always has $0$ as an eigenvalue. Check whether a second eigenvalue can coexist with it.

## Solution

**SALAH.** It is true that $0$ is an eigenvalue of every singular matrix: $\det(A) = 0$ means $\det(0 \cdot I - A) = \det(-A) = 0$, so $0$ is a root of the characteristic polynomial. But it need not be the only one. Counterexample:

$$A = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}, \qquad \det(A) = 0,$$

whose eigenvalues are $0$ and $1$. The correct statement is that $0$ is at least one eigenvalue, not the only one (the claim would only hold for $1 \times 1$ matrices).
