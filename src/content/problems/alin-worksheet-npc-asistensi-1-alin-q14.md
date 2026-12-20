---
id: "alin-worksheet-npc-asistensi-1-alin-q14"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 14
question_label: "Slide 19"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 19)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The counterexample on the slide is garbled ('2x + b = 3' mixes unknowns, and 'z = -2' names a variable that is not in the system). The solution uses a clean counterexample instead."
---

## Problem

Dua matriks koefisien ekuivalen baris, maka sistem-sistem persamaan linearnya ekuivalen atau mempunyai solusi yang sama

## Hint

Row equivalence of the coefficient matrix says nothing about the right-hand side $b$. Try two systems that share a coefficient matrix up to scaling but differ in $b$.

## Solution

Salah (False). The correct statement uses the augmented matrix: if two augmented matrices $[A\ b]$ and $[C\ d]$ are row equivalent, then the systems $Ax = b$ and $Cx = d$ have the same solutions.

Row equivalence of the coefficient matrices alone is not enough. For example

$$\begin{aligned} x + y &= 2 \\ 2x + 2y &= 3 \end{aligned}$$

The coefficient matrices $[1\ 1]$ and $[2\ 2]$ are row equivalent, since one is twice the other. But the first equation says $x + y = 2$ and the second says $x + y = \frac{3}{2}$, so the two systems have different solution sets. The right-hand sides matter.
