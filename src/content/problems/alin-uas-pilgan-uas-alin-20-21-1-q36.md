---
id: "alin-uas-pilgan-uas-alin-20-21-1-q36"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 36
question_label: "36"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Sudut antara $2\mathbf{a}$ dan $2\mathbf{b}$ sama dengan sudut antara $T(\mathbf{a})$ dan $T(\mathbf{b})$'
  - key: "b"
    text: '$\mathbf{a}$ dan $T(\mathbf{a})$ mempunyai panjang yang sama'
  - key: "c"
    text: '$(\operatorname{Det}([T]))^2 = 1$'
  - key: "d"
    text: 'Semua jawaban lain BENAR'
correct_choice:
  - "d"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$T : R^3 \to R^3$ merupakan isometri, maka...

## Hint

An isometry preserves inner products, hence lengths and angles. What does that say about $\det[T]$?

## Solution

An isometry satisfies $\langle T(\mathbf{u}), T(\mathbf{v}) \rangle = \langle \mathbf{u}, \mathbf{v} \rangle$ for all $\mathbf{u}, \mathbf{v}$.

- **a:** the angle between $2\mathbf{a}$ and $2\mathbf{b}$ equals the angle between $\mathbf{a}$ and $\mathbf{b}$ (scaling both vectors does not change $\cos\alpha$), and the isometry preserves that angle. True.
- **b:** $\|T(\mathbf{a})\|^2 = \langle T(\mathbf{a}), T(\mathbf{a}) \rangle = \langle \mathbf{a}, \mathbf{a} \rangle = \|\mathbf{a}\|^2$. True.
- **c:** $[T]^T[T] = I$ implies $\det([T])^2 = 1$, that is $\det([T]) = \pm 1$. True.

Since a, b and c all hold, the answer is **d**.
