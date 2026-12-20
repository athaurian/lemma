---
id: "alin-uas-jawab-pg-uas-1-q21"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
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
    text: "$T : R^2 \\to R^2, T : (a,b) \\mapsto (ab, 2a + b)$"
  - key: "b"
    text: "$T : V \\to W, T(\\mathbf{a}) = \\mathbf{0}$"
  - key: "c"
    text: "$T : V \\to V, T(\\mathbf{v}) = -\\mathbf{v}$"
  - key: "d"
    text: "$T : R^2 \\to R^3, T : (a,b) \\mapsto (0, a, -a - b)$"
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 7)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 7)"
has_diagram: false
---

## Problem

Berikut ini yang **bukan** merupakan transformasi linier adalah...

a. $T : R^2 \to R^2, T : (a,b) \mapsto (ab, 2a + b)$

b. $T : V \to W, T(\mathbf{a}) = \mathbf{0}$

c. $T : V \to V, T(\mathbf{v}) = -\mathbf{v}$

d. $T : R^2 \to R^3, T : (a,b) \mapsto (0, a, -a - b)$

## Hint

Test $T(2\mathbf{v}) = 2T(\mathbf{v})$: the product $ab$ in the first component is suspicious.

## Solution

The answer is **a**. $T(2,2) = (4,6)$, but $2T(1,1) = 2(1,3) = (2,6)$, so $T$ is not homogeneous. The others are linear: the zero map (b), the negation map (c), and $(a,b) \mapsto (0,a,-a-b)$ (d), whose components are linear forms.

## Rubric Notes

Source markings: **a** is highlighted (the intended answer), the saved answer is c.
