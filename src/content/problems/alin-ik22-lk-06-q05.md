---
id: "alin-ik22-lk-06-q05"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 5
language: "id"
question_label: "5"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The lambda glyphs are set in SymbolMT and are missing from the plain text layer. They were confirmed from the span dump and a 300 dpi render."
---

## Problem

Jika $A$ matriks nxn, $\lambda$ adalah bilangan nyata, maka pernyataan-pernyataan berikut ekuivalen (mempunyai nilai kebenaran yang sama): dengan $\lambda$ adalah nilai eigen untuk $A$ adalah

1) $\lambda$ adalah akar persamaan karakteristik ..............................
2) Terdapat vektor tak nol $x$ sedemikian hingga .......................
3) SPL $(\lambda I - A)x = 0$ mempunyai penyelesaian............................

## Hint

Use $\lambda I - A$ in every blank, and remember that a homogeneous system has a nonzero solution exactly when its coefficient matrix is singular.

## Solution

The completed statements are:

1) $\lambda$ adalah akar persamaan karakteristik $\det(\lambda I - A) = 0$.
2) Terdapat vektor tak nol $x$ sedemikian hingga $Ax = \lambda x$.
3) SPL $(\lambda I - A)x = 0$ mempunyai penyelesaian tak trivial (yaitu $x \neq 0$).

Why they are equivalent: $\det(\lambda I - A) = 0$ means the matrix $\lambda I - A$ is singular, which is the same as saying that the homogeneous system $(\lambda I - A)x = 0$ has a nonzero solution. Rewriting $(\lambda I - A)x = 0$ as $\lambda x - Ax = 0$ gives $Ax = \lambda x$, exactly the definition of an eigenvector $x \neq 0$ with eigenvalue $\lambda$. The printed statement uses $\det(\lambda I - A)$. Using $\det(A - \lambda I)$ gives the same roots, because $\det(A - \lambda I) = (-1)^n \det(\lambda I - A)$.
