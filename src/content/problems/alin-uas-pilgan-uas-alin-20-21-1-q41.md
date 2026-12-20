---
id: "alin-uas-pilgan-uas-alin-20-21-1-q41"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 41
question_label: "41"
points: 1
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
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
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika $T$ adalah operator linear satu-satu di ruang euclid $R^n$, maka $\operatorname{Range}(T) = R^n$.

## Hint

For a square matrix, one-to-one and onto are equivalent.

## Solution

$T : R^n \to R^n$ is one-to-one, so $\operatorname{Kernel}(T) = \{\mathbf{0}\}$ and its standard matrix has independent columns, hence full rank $n$. By rank-nullity,

$$\dim \operatorname{Range}(T) = n - 0 = n,$$

and a subspace of dimension $n$ in $R^n$ is all of $R^n$. Equivalently, $[T]$ is invertible, so $T$ is onto. The statement is **True**.
