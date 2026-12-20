---
id: 'alin-uas-pilgan-uas-searchable-q17'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 17
question_label: "17"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice:
  - 'False'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 6)'
rubric_files: []
has_diagram: false
---

## Problem

$A$ matriks persegi $n \times n$ dengan entri-entri real, maka $A$ mempunyai paling banyak $n$ nilai eigen real berbeda dan paling sedikit satu nilai eigen real. (5)

## Hint

A real polynomial can have non-real roots. Consider a rotation matrix.

## Solution

The first part is true. The characteristic polynomial has degree $n$, so it has at most $n$ distinct real roots.

The second part is false. A real matrix need not have any real eigenvalue. The rotation by $90^\circ$,

$$R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \qquad \det(R - \lambda I) = \lambda^2 + 1,$$

has eigenvalues $\lambda = \pm i$. A $2 \times 2$ real rotation by a non-straight angle has no real eigenvalue. The statement is **False**.
