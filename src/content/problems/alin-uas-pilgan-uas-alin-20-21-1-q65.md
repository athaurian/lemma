---
id: "alin-uas-pilgan-uas-alin-20-21-1-q65"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 65
question_label: "65"
points: 1
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "True"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diketahui bahwa $T : R^n \to R^m$, maka $\operatorname{Range}(T)$ adalah subruang dari $R^m$.

## Hint

The range is the set of images $T(\mathbf{x})$. Show it is closed under addition and scalar multiplication.

## Solution

$\operatorname{Range}(T) = \{T(\mathbf{x}) : \mathbf{x} \in R^n\}$ is a subset of $R^m$ (the codomain). It is a subspace:

- $\mathbf{0} = T(\mathbf{0})$ lies in it.
- If $\mathbf{y}_1 = T(\mathbf{x}_1)$ and $\mathbf{y}_2 = T(\mathbf{x}_2)$ are in it, then $\mathbf{y}_1 + \mathbf{y}_2 = T(\mathbf{x}_1 + \mathbf{x}_2)$ is in it.
- If $\mathbf{y} = T(\mathbf{x})$ is in it and $c$ is a scalar, $c\mathbf{y} = T(c\mathbf{x})$ is in it.

So $\operatorname{Range}(T)$ is a subspace of $R^m$. The statement is **True**.
