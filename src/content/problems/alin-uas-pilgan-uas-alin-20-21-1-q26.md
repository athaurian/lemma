---
id: "alin-uas-pilgan-uas-alin-20-21-1-q26"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 26
question_label: "26"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Nilai eigen bisa bernilai pecahan'
  - key: "b"
    text: 'Setiap nilai eigen bersesuaian dengan satu vektor eigen'
  - key: "c"
    text: 'Nilai eigen bisa berupa bilangan kompleks'
  - key: "d"
    text: '$A$ memiliki paling banyak $n$ nilai eigen berbeda'
correct_choice:
  - "b"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini kalimat mengenai nilai eigen $A_{n \times n}$ yang SALAH adalah...

## Hint

An eigenvalue comes with a whole eigenspace of eigenvectors. The other three claims are standard facts.

## Solution

- **a** can be true: $A = \begin{pmatrix} 1/2 \end{pmatrix}$ has eigenvalue $1/2$.
- **c** is true: the rotation $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ has eigenvalues $\pm i$.
- **d** is true: the characteristic polynomial has degree $n$, so there are at most $n$ distinct eigenvalues.
- **b** is false: an eigenvalue corresponds to infinitely many eigenvectors, all nonzero vectors of its eigenspace $E_\lambda$. For $A = I$ the eigenvalue $1$ corresponds to every nonzero vector of $R^n$.

The incorrect sentence is **b**.
