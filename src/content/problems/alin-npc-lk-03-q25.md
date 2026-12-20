---
id: "alin-npc-lk-03-q25"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Determinan (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 25
question_label: "C5"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK3/LK03_Determinan_Rev01_Sep2025.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$E$ merupakan matriks elementer dan $\det(E) = -1$, maka dapat dipastikan bahwa $E$ diperoleh dari $I$ dengan operasi tukar baris.

## Hint

List every elementary operation whose determinant is $-1$.

## Solution

**SALAH.** There are two kinds of elementary matrix with determinant $-1$: a row swap (determinant $-1$) and a matrix obtained from $I$ by multiplying one row by $-1$. For instance $E = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ is elementary, has $\det(E) = -1$, and comes from $I$ by scaling a row, not by swapping rows. So $\det(E) = -1$ does not force a row swap.
