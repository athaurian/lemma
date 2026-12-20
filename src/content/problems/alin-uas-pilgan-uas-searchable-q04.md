---
id: 'alin-uas-pilgan-uas-searchable-q04'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 4
question_label: "4"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
  - 'vector-spaces'
difficulty: 3
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Dimensi Ruang Eigen $E_{-5}$ adalah $1$'
  - key: 'b'
    text: 'Multiplisitas aljabar untuk nilai Eigen $1$ adalah $2$'
  - key: 'c'
    text: 'Multiplisitas geometri untuk nilai Eigen $2$ sama dengan multiplisitas aljabarnya'
  - key: 'd'
    text: '$E_2$ adalah subruang di $R^6$'
correct_choice:
  - 'c'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 2)'
rubric_files: []
audit_notes:
  - 'Defective item: with the printed polynomial, options b and d are also false. c is recorded as the intended exception.'
has_diagram: false
---

## Problem

$A$ adalah matriks dengan persamaan karakteristik $(\lambda - 1)^1(\lambda - 2)^3(\lambda + 5) = 0$, maka pernyataan berikut ini bernilai benar, **kecuali**...

## Hint

The degree of the characteristic polynomial is the size of $A$. Geometric multiplicity never exceeds algebraic multiplicity.

## Solution

The characteristic polynomial has degree $1 + 3 + 1 = 5$, so $A$ is $5 \times 5$. Its eigenvalues are $\lambda = 1$ (algebraic multiplicity $1$), $\lambda = 2$ (multiplicity $3$), and $\lambda = -5$ (multiplicity $1$).

- **a** is true: the algebraic multiplicity of $-5$ is $1$, and $1 \le \dim E_{-5} \le 1$, so $\dim E_{-5} = 1$.
- **b** is false as printed: the factor $(\lambda - 1)$ has exponent $1$, so the algebraic multiplicity of $1$ is $1$, not $2$.
- **c** is the intended exception: $\dim E_2 = 3 - \operatorname{rank}(A - 2I)$ can be $1$, $2$, or $3$. Equality with the algebraic multiplicity is not guaranteed, for example a single Jordan block for $\lambda = 2$ gives $\dim E_2 = 1 < 3$.
- **d** is false as printed: eigenspaces of a $5 \times 5$ matrix lie in $R^5$, not $R^6$.

The intended answer is **c**: geometric multiplicity need not equal algebraic multiplicity. Options b and d are inconsistent with the printed polynomial, which suggests typos in the source (the intended polynomial was probably $(\lambda - 1)^2(\lambda - 2)^3(\lambda + 5)$).
