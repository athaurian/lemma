---
id: "alin-ik22-lk-06-q04"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 4
language: "id"
question_label: "4"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Buktikan bahwa: (a) Jika $A$ mempunyai inverse, maka tidak mempunyai nilai eigen $0$, dan (b) jika $A$ tidak mempunyai inverse maka salah satu nilai eigennya $0$.

## Hint

An eigenvalue $0$ means $Ax = 0$ for some nonzero $x$. Compare that with the definition of invertibility, and with $\det(A) = 0$.

## Solution

(a) Suppose $A$ is invertible and $\lambda = 0$ is an eigenvalue, so there is a nonzero vector $x$ with $Ax = 0$. Multiplying by $A^{-1}$ gives $x = A^{-1}0 = 0$, which contradicts $x \neq 0$. Hence $0$ is not an eigenvalue of an invertible matrix.

(b) Suppose $A$ is not invertible. Then $\det(A) = 0$. The characteristic polynomial is $p(\lambda) = \det(\lambda I - A)$, and

$$p(0) = \det(-A) = (-1)^n \det(A) = 0,$$

so $\lambda = 0$ is a root of the characteristic polynomial, hence an eigenvalue of $A$. Equivalently, since $A$ is singular, $Ax = 0$ has a nonzero solution $x$, and that $x$ is an eigenvector with eigenvalue $0$.
