---
id: 'alin-uas-pilgan-uas-searchable-q05'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 5
question_label: "5"
points: 1
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
  - 'linear-transformations'
difficulty: 1
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice:
  - 'False'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 2)'
rubric_files: []
has_diagram: false
---

## Problem

$T$ adalah pencerminan terhadap garis $y = x$, maka vektor eigen untuk nilai eigen $-1$ adalah semua vektor tidak nol pada garis $y = x$.

## Hint

A reflection fixes the mirror line and flips the direction perpendicular to it.

## Solution

Reflection across $y = x$ maps $(x,y)$ to $(y,x)$. A vector on the line $y = x$ satisfies $(x,x) \mapsto (x,x)$, so it is an eigenvector with eigenvalue $1$, not $-1$. The eigenvectors for eigenvalue $-1$ are the nonzero vectors on the perpendicular line $y = -x$, since $(x,-x) \mapsto (-x,x) = -(x,-x)$.

The statement mixes up the two eigendirections, so it is **False**.
