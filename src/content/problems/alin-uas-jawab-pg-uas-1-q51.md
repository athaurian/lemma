---
id: "alin-uas-jawab-pg-uas-1-q51"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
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
    text: "$A$ memiliki 2 nilai Eigen berbeda"
  - key: "b"
    text: "Multiplisitas aljabar untuk nilai Eigen 3 sama dengan multiplisitas geometrinya"
  - key: "c"
    text: "$A$ dapat didiagonalisasi"
  - key: "d"
    text: "$\\operatorname{Det}(A + I) = 0$"
correct_choice: "c"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 16)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 16)"
has_diagram: false
audit_notes:
  - "No key marking. The answer was derived (SymPy-checked characteristic polynomial) and it agrees with the saved answer."
---

## Problem

Diberikan $A = \begin{pmatrix} 1 & 2 & 1 \\ 1 & 0 & 2 \\ 1 & 1 & 0 \end{pmatrix}$, pernyataan berikut ini bernilai benar, **kecuali**...

a. $A$ memiliki 2 nilai Eigen berbeda

b. Multiplisitas aljabar untuk nilai Eigen 3 sama dengan multiplisitas geometrinya

c. $A$ dapat didiagonalisasi

d. $\operatorname{Det}(A + I) = 0$

## Hint

Compute the characteristic polynomial, then check the dimension of the eigenspace of the repeated eigenvalue.

## Solution

The answer is **c**. Expanding,

$$\det(A - \lambda I) = -\lambda^3 + \lambda^2 + 5\lambda + 3 = -(\lambda - 3)(\lambda + 1)^2,$$

so the eigenvalues are $3$ and $-1$, giving two distinct eigenvalues (a true) and algebraic multiplicity $1$ for $3$ (b true, geometric multiplicity is also $1$). Since $\operatorname{Det}(A + I) = 0$ (d true) because $-1$ is an eigenvalue. However $A + I = \begin{pmatrix} 2 & 2 & 1 \\ 1 & 1 & 2 \\ 1 & 1 & 1 \end{pmatrix}$ has rank $2$, so $\dim E_{-1} = 1 < 2$, and $A$ is not diagonalizable.

## Rubric Notes

Source markings: no highlight, the saved answer is c.
