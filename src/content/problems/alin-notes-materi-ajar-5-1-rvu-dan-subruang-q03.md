---
id: "alin-notes-materi-ajar-5-1-rvu-dan-subruang-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 5.1 Ruang Vektor Umum dan Subruang"
paper_slug: "alin-notes-materi-ajar-5-1-rvu-dan-subruang"
question_number: 3
question_label: "Pemicu"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_1 RVU dan Subruang.pdf (p. 8)"
rubric_files: []
has_diagram: false
---

## Problem

1. $Null(A)$ adalah himpunan semua solusi SPL $Ax = 0$. Tunjukkan $Null(A)$ subruang
2. Subruang dari apa, jika $A$ berordo $4 \times 12$?
3. B/S $Null(A)$ subruang $R^4$, jika $A$ berordo $4 \times 12$?

## Hint

The null space is a subspace of the ambient space where the unknown vector lives, and the number of rows of $A$ only counts the equations.

## Solution

1. $Null(A) = \{x : Ax = 0\}$ satisfies the three subspace conditions: it is nonempty ($A0 = 0$), closed under addition ($A(x+y) = Ax + Ay = 0$), and closed under scalar multiplication ($A(kx) = kAx = 0$).
2. $Null(A)$ is a subspace of $R^{12}$. Since $A$ has order $4 \times 12$, the vector $x$ must have 12 components for $Ax$ to be defined, while the 4 only counts the equations.
3. False. For $A$ of order $4 \times 12$, vectors in $Null(A)$ have 12 components, so they are not vectors in $R^4$: with $A$ the $4 \times 12$ zero matrix, $Null(A) = R^{12}$ contains $(0,0,0,0,0,0,0,0,0,0,0,1)$, which is not in $R^4$.
