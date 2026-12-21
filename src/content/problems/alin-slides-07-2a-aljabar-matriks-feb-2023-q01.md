---
id: "alin-slides-07-2a-aljabar-matriks-feb-2023-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian a) (Feb 2023)"
paper_slug: "alin-slides-07-2a-aljabar-matriks-feb-2023"
question_number: 1
question_label: "Contoh: Sifat matriks – SPL"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-07-2a-aljabar-matriks-feb-2023-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/07_2a Aljabar Matriks Feb 2023.pptx (slide 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Slide 3 repeats the same example as an earlier, incomplete draft with a 4x4 identity, so only the complete slide 4 version is extracted."
---

## Problem

SPL $Ax = b$ matriks augmented $[A|b]$ direduksi menjadi $[A'|b']$. Jika $A'$ matriks identitas, maka
$$[A'|b'] = \begin{bmatrix} 1 & 0 & 0 & -1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 9 \end{bmatrix}$$
SPL homogen $[A|0]$ direduksi menjadi $[A'|0]$. Jika $A'$ matriks identitas, maka:
$$[A'|0] = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{bmatrix}$$

## Hint

When the coefficient part is already the identity matrix, each row reads as one unknown equal to the corresponding entry of the last column. The homogeneous system has a zero last column.

## Solution

For the first system the rows of $[I_3|b']$ are
$$\begin{aligned} x_1 &= -1 \\ x_2 &= 2 \\ x_3 &= 9 \end{aligned}$$
so the system has the unique solution $x = (-1, 2, 9)$.

For the homogeneous system the rows of $[I_3|0]$ are
$$\begin{aligned} x_1 &= 0 \\ x_2 &= 0 \\ x_3 &= 0 \end{aligned}$$
so it has only the trivial solution $x = 0$.
