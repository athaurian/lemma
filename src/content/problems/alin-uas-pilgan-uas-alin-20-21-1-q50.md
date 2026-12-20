---
id: "alin-uas-pilgan-uas-alin-20-21-1-q50"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 50
question_label: "50"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Ruang eigen $E_2 = R^2$'
  - key: "b"
    text: 'Multiplisitas geometri untuk nilai eigen 2 adalah 1'
  - key: "c"
    text: 'Nilai eigen$(T) = 2$'
  - key: "d"
    text: '$\operatorname{Range}(T) = R^2$'
correct_choice:
  - "b"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini merupakan sifat dari operator linear delatasi dengan faktor 2 di $R^2$, **kecuali**...

## Hint

Dilation by 2 sends every vector to twice itself: every vector is an eigenvector with eigenvalue 2.

## Solution

Dilation by factor $2$ is $T(\mathbf{v}) = 2\mathbf{v}$, with standard matrix $2I$.

- **a** is a property: every $\mathbf{v} \in R^2$ satisfies $T(\mathbf{v}) = 2\mathbf{v}$, so $E_2 = R^2$.
- **c** is a property: the only eigenvalue is $2$.
- **d** is a property: $2I$ is invertible, so $T$ is onto and $\operatorname{Range}(T) = R^2$.
- **b** is not a property: $\dim E_2 = \dim R^2 = 2$, so the geometric multiplicity of $2$ is $2$, not $1$.

The answer is **b**.
