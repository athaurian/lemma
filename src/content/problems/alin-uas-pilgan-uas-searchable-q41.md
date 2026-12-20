---
id: 'alin-uas-pilgan-uas-searchable-q41'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 41
question_label: "41"
points: 1
language: "id"
topics:
  - 'linear-transformations'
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
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 13)'
rubric_files: []
has_diagram: false
---

## Problem

Jika $T$ adalah operator linear satu-satu di ruang euclid $R^n$, maka $\operatorname{Range}(T) = R^n$

## Hint

For a linear map on a finite-dimensional space, injective implies surjective when domain and codomain have the same dimension.

## Solution

If $T : R^n \to R^n$ is injective, then $\operatorname{Kernel}(T) = \{\mathbf{0}\}$. By the rank-nullity theorem,

$$\dim \operatorname{Range}(T) = n - \dim \operatorname{Kernel}(T) = n,$$

and a subspace of $R^n$ of dimension $n$ is all of $R^n$. So $\operatorname{Range}(T) = R^n$. The statement is **True**.
