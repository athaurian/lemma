---
id: "alin-uas-pilgan-uas-alin-20-21-1-q39"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 39
question_label: "39"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Null}(A) = R^n$'
  - key: "b"
    text: '$A^{-1}$ ortogonal'
  - key: "c"
    text: '$A^T$ ortogonal'
  - key: "d"
    text: '$\det(2A) = 2^n\det(A)$'
correct_choice:
  - "a"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini BUKAN sifat orthogonal matriks $A_{n \times n}$ ...

## Hint

An orthogonal matrix is invertible. Start from $A^T A = I$.

## Solution

$A$ orthogonal means $A^T A = A A^T = I$, so $A$ is invertible and $\operatorname{Null}(A) = \{\mathbf{0}\}$.

- **a** is not a property: $\operatorname{Null}(A) = R^n$ would mean $A$ is the zero map, impossible since $A$ is invertible.
- **b** is a property: $(A^{-1})^T A^{-1} = (A^T)^{-1}A^{-1} = (AA^T)^{-1} = I$.
- **c** is a property: $A^T$ satisfies $(A^T)^T A^T = AA^T = I$.
- **d** is a general identity for every $n \times n$ matrix (each of the $n$ rows is multiplied by $2$), so it holds for orthogonal $A$ as well.

The answer is **a**.
