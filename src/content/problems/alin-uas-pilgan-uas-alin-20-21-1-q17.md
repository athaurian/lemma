---
id: "alin-uas-pilgan-uas-alin-20-21-1-q17"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 17
question_label: "17"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "False"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ matriks persegi $n \times n$ dengan entri-entri real, maka $A$ mempunyai paling banyak $n$ nilai eigen real berbeda dan paling sedikit satu nilai eigen real. (S)

## Hint

The first half is counting. For the second half think of a rotation.

## Solution

The characteristic polynomial has degree $n$, so it has at most $n$ distinct real roots: the first claim is true.

The second claim, that $A$ has at least one real eigenvalue, is false. The rotation

$$A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$$

is a real matrix whose characteristic polynomial is $\lambda^2 + 1$, with eigenvalues $\lambda = \pm i$ only. More generally, a $2k \times 2k$ block diagonal matrix of such rotations has no real eigenvalue at all.

Since the composite statement asserts both claims, it is **False**.
