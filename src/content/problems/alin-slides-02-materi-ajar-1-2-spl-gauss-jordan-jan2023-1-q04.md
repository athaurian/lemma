---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 4
question_label: "Contoh: Operasi baris elementer"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Each of the three operations is applied to the original system independently, not in sequence."
---

## Problem

Diberikan spl
$$\begin{aligned} x_1 + x_2 + x_3 &= 10 \\ x_1 + x_3 &= 5 \\ 2x_1 + x_2 + 3x_3 &= 15 \end{aligned}$$
dengan matriks diperbesar
$$\begin{bmatrix} 1 & 1 & 1 & 10 \\ 1 & 0 & 1 & 5 \\ 2 & 1 & 3 & 15 \end{bmatrix}.$$

Terapkan operasi baris elementer berikut pada spl dan pada matriks diperbesarnya:

1. $R_1 \leftarrow 10R_1$
2. $R_1 \leftrightarrow R_3$
3. $R_1 \leftarrow R_1 + 2R_2$

## Hint

A row operation acts on one whole equation, so it changes the same row of the coefficient matrix and the same constant. Each operation below starts again from the original system.

## Solution

1. $R_1 \leftarrow 10R_1$ multiplies the first equation and the first row by 10:
$$\begin{aligned} 10x_1 + 10x_2 + 10x_3 &= 100 \\ x_1 + x_3 &= 5 \\ 2x_1 + x_2 + 3x_3 &= 15 \end{aligned} \qquad \begin{bmatrix} 10 & 10 & 10 & 100 \\ 1 & 0 & 1 & 5 \\ 2 & 1 & 3 & 15 \end{bmatrix}.$$

2. $R_1 \leftrightarrow R_3$ swaps the first and third equations, and the first and third rows:
$$\begin{aligned} 2x_1 + x_2 + 3x_3 &= 15 \\ x_1 + x_3 &= 5 \\ x_1 + x_2 + x_3 &= 10 \end{aligned} \qquad \begin{bmatrix} 2 & 1 & 3 & 15 \\ 1 & 0 & 1 & 5 \\ 1 & 1 & 1 & 10 \end{bmatrix}.$$

3. $R_1 \leftarrow R_1 + 2R_2$ adds twice the second equation to the first one:
$$\begin{aligned} 3x_1 + x_2 + 3x_3 &= 20 \\ x_1 + x_3 &= 5 \\ 2x_1 + x_2 + 3x_3 &= 15 \end{aligned} \qquad \begin{bmatrix} 3 & 1 & 3 & 20 \\ 1 & 0 & 1 & 5 \\ 2 & 1 & 3 & 15 \end{bmatrix}.$$

All three systems are equivalent to the original one, so they have the same solution set.
