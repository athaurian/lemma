---
id: 'alin-uas-pilgan-uas-searchable-q21'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 21
question_label: "21"
points: 1
language: "id"
topics:
  - 'linear-transformations'
difficulty: 1
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$T : R^2 \to R^2, T : (a,b) \mapsto (ab, 2a + b)$'
  - key: 'b'
    text: '$T : V \to W, T(\mathbf{a}) = \mathbf{0}$'
  - key: 'c'
    text: '$T : V \to W, T(\mathbf{v}) = -\mathbf{v}$'
  - key: 'd'
    text: '$T : R^2 \to R^3, T : (a,b) \mapsto (0, a, -a - b)$'
correct_choice:
  - 'a'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 7)'
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini yang **bukan** merupakan transformasi linier adalah...

## Hint

Check additivity and homogeneity. A product of the coordinates breaks both.

## Solution

A map $T$ is linear when $T(\mathbf{x} + \mathbf{y}) = T(\mathbf{x}) + T(\mathbf{y})$ and $T(c\mathbf{x}) = cT(\mathbf{x})$.

- **a** is not linear: $T(1,0) = (0,2)$ and $T(0,1) = (0,1)$, so $T(1,1) = (1,3)$ while $T(1,0) + T(0,1) = (0,3)$.
- **b** the zero map is linear.
- **c** $T(\mathbf{v}) = -\mathbf{v}$ is linear (scalar $-1$).
- **d** $T(a,b) = (0,a,-a-b)$ is linear because every component is a linear combination of $a$ and $b$.

The answer is **a**.
