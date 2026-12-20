---
id: "alin-uas-pilgan-uas-alin-20-21-1-q05"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 5
question_label: "5"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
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
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$T$ adalah pencerminan terhadap garis $y = x$, maka vektor eigen untuk nilai eigen $-1$ adalah semua vektor tidak nol pada garis $y = x$.

## Hint

A reflection fixes its mirror line and reverses the perpendicular direction.

## Solution

Reflection in the line $y = x$ is $T(x, y) = (y, x)$. For eigenvalue $-1$ we need $T(\mathbf{v}) = -\mathbf{v}$, that is 
$$(y, x) = (-x, -y) \iff y = -x.$$

So the eigenvectors for $-1$ are exactly the nonzero vectors on the line $y = -x$. Vectors on $y = x$ satisfy $T(x, x) = (x, x)$: they belong to eigenvalue $1$, not $-1$. The statement is **False**.
