---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 20
question_label: "Latihan 6"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 57)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 6. Selesaikan spl berikut.

1. $\begin{bmatrix} 1 & 2 & 10 \\ 2 & 1 & 5 \\ 3 & 3 & 15 \end{bmatrix}$

2. $\begin{bmatrix} 1 & 3 & 4 \\ 2 & 6 & 8 \\ 3 & 9 & 12 \\ 10 & 30 & 40 \end{bmatrix}$

3. $\begin{bmatrix} 1 & 2 & 4 \\ 2 & 1 & 6 \\ 2 & 4 & 1 \\ 1 & 1 & 1 \\ 1 & 0 & 0 \end{bmatrix}$

## Hint

Reduce each matrix and compare the ranks to decide whether the system is consistent and, if so, how many solutions it has.

## Solution

1. With $R_2 \leftarrow R_2 - 2R_1$ and $R_3 \leftarrow R_3 - 3R_1$:
$$\begin{bmatrix} 1 & 2 & 10 \\ 0 & -3 & -15 \\ 0 & -3 & -15 \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & 2 & 10 \\ 0 & 1 & 5 \\ 0 & 0 & 0 \end{bmatrix}.$$
The second row gives $y = 5$, and the first gives $x = 10 - 2(5) = 0$. The unique solution is $(x, y) = (0, 5)$.

2. All four rows are proportional to the first row. The system reduces to the single equation
$$x + 3y = 4,$$
so with $y = t$, $(x, y) = (4 - 3t,\ t)$. There are infinitely many solutions.

3. The last two rows give $x + y = 1$ and $x = 0$, so $x = 0$ and $y = 1$. Substituting into the first row, $x + 2y = 2$, but the matrix requires $x + 2y = 4$. The contradiction $2 = 4$ shows that the system is inconsistent and has no solution.
