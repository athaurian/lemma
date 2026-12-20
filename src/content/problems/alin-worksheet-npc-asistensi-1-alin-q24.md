---
id: "alin-worksheet-npc-asistensi-1-alin-q24"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 24
question_label: "Slide 30"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Baris-baris $[A\ b]$ adalah kelipatan skalar baris-baris $[C\ d]$'
  - key: "b"
    text: '$[A\ b]$ dan $[C\ d]$ ekuivalen baris'
  - key: "c"
    text: '$[A\ b]$ dapat diperoleh dari $[C\ d]$ dengan operasi baris elementer'
  - key: "d"
    text: 'Bentuk eselon baris tereduksi dari $[A\ b]$ dan $[C\ d]$ sama'
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 30)"
rubric_files: []
has_diagram: false
---

## Problem

Dua SPL $Ax = b$ ekuivalen dengan $Cx = d$, maka berikut ini yang bisa SALAH adalah

Select one:

a. Baris-baris $[A\ b]$ adalah kelipatan skalar baris-baris $[C\ d]$

b. $[A\ b]$ dan $[C\ d]$ ekuivalen baris

c. $[A\ b]$ dapat diperoleh dari $[C\ d]$ dengan operasi baris elementer

d. Bentuk eselon baris tereduksi dari $[A\ b]$ dan $[C\ d]$ sama

## Hint

Equivalent systems have row-equivalent augmented matrices. Row equivalence allows adding a multiple of one row to another, not only scaling rows.

## Solution

The answer is **a**, the one that can be wrong.

If $Ax = b$ and $Cx = d$ have the same solution set, then the augmented matrices $[A\ b]$ and $[C\ d]$ are row equivalent (for consistent systems, and this is the standing assumption of the theorem). Row equivalence means:

- b is true: the two augmented matrices are row equivalent.
- c is true: one is obtained from the other by elementary row operations.
- d is true: row-equivalent matrices have the same reduced row echelon form.

Option a is not guaranteed. Row equivalence permits any invertible combination of rows, not just scalar multiples. For example

$$[A\ b] = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \end{bmatrix}, \qquad [C\ d] = \begin{bmatrix} 1 & 1 & 2 \\ 1 & -1 & 0 \end{bmatrix}$$

are row equivalent, since the rows of the second are the sum and the difference of the rows of the first. Both describe the point $x = 1$, $y = 1$. Yet no row of the first is a scalar multiple of a row of the second.

[Verification Note: for inconsistent systems with the same empty solution set, the augmented matrices need not be row equivalent, so b, c and d can also fail in that degenerate case. The intended reading is the standard theorem for systems with the same solutions, for which a is the only option that can be wrong.]
