---
id: "alin-quiz-npc-pr-4-14112017-q13"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 13
question_label: "C.1"
points: 20
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-4-14112017-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 2)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 3)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

1. [20 poin] Tentukan basis dan dimensi Ruang Baris, Ruang Kolom, dan Ruang Null masing-masing matriks berikut:

a. $\begin{bmatrix} 3 & 4 & -1 & 8 & 11 & 17 \\ -2 & -2 & 2 & 0 & -2 & -10 \\ 1 & 2 & 2 & 11 & 11 & 5 \end{bmatrix}$

b. $\begin{bmatrix} 3 & 2 & -2 \\ 1 & 3 & 2 \\ 2 & 1 & 5 \\ -2 & 2 & 0 \end{bmatrix}$

## Hint

Row-reduce each matrix. The nonzero rows of the reduced form give a row-space basis, the pivot columns of the original matrix give a column-space basis, and the solutions of the homogeneous system give a null-space basis.

## Solution

**a.** Row reduction gives

$$\begin{bmatrix} 3 & 4 & -1 & 8 & 11 & 17 \\ -2 & -2 & 2 & 0 & -2 & -10 \\ 1 & 2 & 2 & 11 & 11 & 5 \end{bmatrix} \sim \begin{bmatrix} 1 & 0 & 0 & 1 & -1 & -3 \\ 0 & 1 & 0 & 2 & 4 & 6 \\ 0 & 0 & 1 & 3 & 2 & -2 \end{bmatrix}.$$

The rank is $3$ and there are $6$ columns.

- **Ruang Baris:** basis $\{(1,0,0,1,-1,-3),\ (0,1,0,2,4,6),\ (0,0,1,3,2,-2)\}$, dimensi $3$.
- **Ruang Kolom:** the pivot columns $1$, $2$, $3$ of the original matrix, so a basis is $\{(3,-2,1),\ (4,-2,2),\ (-1,2,2)\}$, dimensi $3$.
- **Ruang Null:** with free variables $x_{4}, x_{5}, x_{6}$ we get $x_{1} = -x_{4} + x_{5} + 3x_{6}$, $x_{2} = -2x_{4} - 4x_{5} - 6x_{6}$ and $x_{3} = -3x_{4} - 2x_{5} + 2x_{6}$, so a basis is $\{(-1,-2,-3,1,0,0),\ (1,-4,-2,0,1,0),\ (3,-6,2,0,0,1)\}$, dimensi $3$.

Check: $\dim$ Ruang Baris $+\dim$ Ruang Null $= 3 + 3 = 6$, the number of columns.

**b.** Row reduction gives

$$\begin{bmatrix} 3 & 2 & -2 \\ 1 & 3 & 2 \\ 2 & 1 & 5 \\ -2 & 2 & 0 \end{bmatrix} \sim \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}.$$

The rank is $3$ and there are $3$ columns.

- **Ruang Baris:** basis $\{(1,0,0),\ (0,1,0),\ (0,0,1)\}$, dimensi $3$ (the row space is all of $\mathbb{R}^{3}$).
- **Ruang Kolom:** all three columns are pivot columns, so a basis is $\{(3,1,2,-2),\ (2,3,1,2),\ (-2,2,5,0)\}$, dimensi $3$.
- **Ruang Null:** the only solution of the homogeneous system is $x = (0,0,0)$, so the basis is empty and the dimension is $0$.

Check: $3 + 0 = 3$, the number of columns.
