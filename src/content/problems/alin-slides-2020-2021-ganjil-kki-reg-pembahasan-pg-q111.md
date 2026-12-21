---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q111"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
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
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: c is selected."
  - "The spectrum and diagonalizability were checked with SymPy: eigenvalues 3 (multiplicity 1) and -1 (multiplicity 2), with geometric multiplicity 1 for -1."
---

## Problem

Diberikan $A = \begin{pmatrix} 1 & 2 & 1 \\ 1 & 0 & 2 \\ 1 & 1 & 0 \end{pmatrix}$, pernyataan berikut ini bernilai benar, **kecuali**...

a. $A$ memiliki 2 nilai Eigen berbeda

b. Multiplisitas aljabar untuk nilai Eigen 3 sama dengan multiplisitas geometrinya

c. $A$ dapat didiagonalisasi

d. $\operatorname{Det}(A + I) = 0$

## Hint

Compute the characteristic polynomial, then compare the algebraic and geometric multiplicities of each eigenvalue.

## Solution

Expanding $\det(A - \lambda I)$ gives

$$\det(A - \lambda I) = -(\lambda - 3)(\lambda + 1)^{2},$$

so the eigenvalues are $3$ (algebraic multiplicity 1) and $-1$ (algebraic multiplicity 2).

- a. is true: exactly two distinct eigenvalues.
- b. is true: for $\lambda = 3$ both multiplicities are 1.
- d. is true: $\det(A + I) = 0$ because $-1$ is an eigenvalue.
- c. is false: $A + I = \begin{pmatrix} 2 & 2 & 1 \\ 1 & 1 & 2 \\ 1 & 1 & 1 \end{pmatrix}$ has rank 2, so $\dim E_{-1} = 1 < 2$ and $A$ is not diagonalizable.

The answer is **c**. A SymPy check confirms that $A$ is not diagonalizable.
