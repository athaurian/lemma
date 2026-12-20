---
id: 'alin-uas-pilgan-uas-searchable-q65'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 65
question_label: "65"
points: 1
language: "id"
topics:
  - 'linear-transformations'
  - 'vector-spaces'
difficulty: 1
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice:
  - 'True'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 21)'
rubric_files: []
has_diagram: false
---

## Problem

Diketahui bahwa $T : R^n \to R^m$, maka $\operatorname{Range}(T)$ adalah subruang dari $R^m$.

## Hint

Show that the range contains $\mathbf{0}$ and is closed under addition and scalar multiplication.

## Solution

$\operatorname{Range}(T) = \{T(\mathbf{x}) : \mathbf{x} \in R^n\}$ is a subset of the codomain $R^m$. It is a subspace:

- $T(\mathbf{0}) = \mathbf{0}$ lies in it.
- If $\mathbf{y}_1 = T(\mathbf{x}_1)$ and $\mathbf{y}_2 = T(\mathbf{x}_2)$, then $\mathbf{y}_1 + \mathbf{y}_2 = T(\mathbf{x}_1 + \mathbf{x}_2)$ lies in it.
- If $\mathbf{y} = T(\mathbf{x})$ and $c$ is a scalar, then $c\mathbf{y} = T(c\mathbf{x})$ lies in it.

The statement is **True**.
