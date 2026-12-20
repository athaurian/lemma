---
id: "alin-uas-pilgan-uas-alin-20-21-1-q19"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 19
question_label: "19"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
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
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika $T$ adalah operator linear di ruang Euclid maka $[T]$ merupakan matriks persegi dan $\mathbf{x}$ adalah vektor eigen $T$. Jika $\mathbf{x}$ tidak nol dan $T(\mathbf{x}) = k\mathbf{x}$ untuk suatu skalar $k$.

## Hint

Recall the definition of eigenvector and eigenvalue, and the shape of the standard matrix of an operator.

## Solution

An operator on a Euclidean space is a linear map $T : V \to V$, so its standard matrix $[T]$ is square ($n \times n$).

By definition, $\mathbf{x}$ is an eigenvector of $T$ when $\mathbf{x} \neq \mathbf{0}$ and

$$T(\mathbf{x}) = k\mathbf{x}$$

for some scalar $k$. The scalar $k$ is the corresponding eigenvalue. In matrix form, $[T]\mathbf{x} = k\mathbf{x}$, that is $\mathbf{x}$ is an eigenvector of the matrix $[T]$ as well. The statement is **True**.
