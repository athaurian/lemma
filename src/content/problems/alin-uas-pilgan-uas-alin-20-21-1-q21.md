---
id: "alin-uas-pilgan-uas-alin-20-21-1-q21"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 21
question_label: "21"
points: 1
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$T : R^2 \to R^2$, $T : (a, b) \mapsto (ab, 2a + b)$'
  - key: "b"
    text: '$T : V \to W$, $T(\mathbf{a}) = \mathbf{0}$'
  - key: "c"
    text: '$T : V \to W$, $T(\mathbf{v}) = -\mathbf{v}$'
  - key: "d"
    text: '$T : R^2 \to R^3$, $T : (a, b) \mapsto (0, a, -a - b)$'
correct_choice:
  - "a"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini yang **bukan** merupakan transformasi linier adalah...

## Hint

A linear map must satisfy $T(c\mathbf{u} + d\mathbf{v}) = cT(\mathbf{u}) + dT(\mathbf{v})$. Look for a product of coordinates.

## Solution

A map is linear when $T(c\mathbf{u} + d\mathbf{v}) = cT(\mathbf{u}) + dT(\mathbf{v})$ for all vectors and scalars.

- **a:** $T(a, b) = (ab,\ 2a + b)$. The first coordinate is a product of the inputs, which is quadratic: $T(1,1) = (1, 3)$ while $T(1,0) + T(0,1) = (0,2) + (0,1) = (0,3)$. Not linear.
- **b:** the zero map is linear.
- **c:** $T(\mathbf{v}) = -\mathbf{v}$ is multiplication by the scalar $-1$, hence linear.
- **d:** $T(a,b) = (0,\ a,\ -a-b)$ has linear-form components, so it is linear.

The non-linear map is **a**.
