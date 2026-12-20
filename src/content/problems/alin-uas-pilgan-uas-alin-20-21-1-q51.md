---
id: "alin-uas-pilgan-uas-alin-20-21-1-q51"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 51
question_label: "51"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: '$A$ memiliki 2 nilai Eigen berbeda'
  - key: "b"
    text: 'Multiplisitas aljabar untuk nilai Eigen 3 sama dengan multiplisitas geometrinya'
  - key: "c"
    text: '$A$ dapat didiagonalisasi'
  - key: "d"
    text: '$\operatorname{Det}(A + I) = 0$'
correct_choice:
  - "c"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-pilgan-uas-alin-20-21-1-q51.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan $A = \begin{pmatrix} 1 & 2 & 1 \\ 1 & 0 & 2 \\ 1 & 1 & 0 \end{pmatrix}$, pernyataan berikut ini bernilai benar, **kecuali**...

## Hint

Compute the characteristic polynomial. Then compare $\dim E_{-1}$ with the algebraic multiplicity of $-1$.

## Solution

The characteristic polynomial is

$$\det(A - \lambda I) = -\lambda^3 + \lambda^2 + 5\lambda + 3 = -(\lambda - 3)(\lambda + 1)^2,$$

so the eigenvalues are $\lambda = 3$ (multiplicity $1$) and $\lambda = -1$ (multiplicity $2$).

- **a** is true: there are exactly two distinct eigenvalues, $3$ and $-1$.
- **b** is true: for $\lambda = 3$, algebraic and geometric multiplicity are both $1$ (a simple eigenvalue always has $\dim E_3 = 1$).
- **d** is true: $\det(A + I) = \det(A - (-1)I) = 0$ because $-1$ is an eigenvalue.
- **c** is false: $A + I = \begin{pmatrix} 2 & 2 & 1 \\ 1 & 1 & 2 \\ 1 & 1 & 1 \end{pmatrix}$ has rank $2$ (its first row equals $-R_2 + 3R_3$), so $\dim E_{-1} = 3 - 2 = 1 < 2$ (the algebraic multiplicity). With a deficient eigenspace, $A$ is not diagonalizable.

The answer is **c**.
