---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 10
question_label: "Eliminasi Gauss-Jordan"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slides 34-35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Eliminasi Gauss-Jordan.

Carilah solusi dari spl
$$\begin{aligned} a + b + c &= 4 \\ 4a + b + 2c &= 4 \\ 10a + 10b + 10c &= 40 \\ 2b &= 4 \end{aligned}$$
dengan matriks augmented
$$A = \begin{bmatrix} 1 & 1 & 1 & 4 \\ 4 & 1 & 2 & 4 \\ 10 & 10 & 10 & 40 \\ 0 & 2 & 0 & 4 \end{bmatrix}.$$

## Hint

Clear the first column below the pivot, then swap the zero row to the bottom and build a pivot in the second column. Finish by making every pivot 1 and clearing above it.

## Solution

Start from $A$. Clear the first column with $R_2 \leftarrow R_2 - 4R_1$ and $R_3 \leftarrow R_3 - 10R_1$:
$$\begin{bmatrix} 1 & 1 & 1 & 4 \\ 0 & -3 & -2 & -12 \\ 0 & 0 & 0 & 0 \\ 0 & 2 & 0 & 4 \end{bmatrix}.$$
Move the zero row down, $R_3 \leftrightarrow R_4$:
$$\begin{bmatrix} 1 & 1 & 1 & 4 \\ 0 & -3 & -2 & -12 \\ 0 & 2 & 0 & 4 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
Build a pivot in row 3 with $R_3 \leftarrow 3R_3 + 2R_2$:
$$\begin{bmatrix} 1 & 1 & 1 & 4 \\ 0 & -3 & -2 & -12 \\ 0 & 0 & -4 & -12 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
Clear above the second pivot with $R_1 \leftarrow R_1 + \frac{1}{3}R_2$:
$$\begin{bmatrix} 1 & 0 & \frac{1}{3} & 0 \\ 0 & -3 & -2 & -12 \\ 0 & 0 & -4 & -12 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
Normalize the third pivot with $R_3 \leftarrow -\frac{1}{4}R_3$, then clear above it with $R_1 \leftarrow R_1 - \frac{1}{3}R_3$ and $R_2 \leftarrow R_2 + 2R_3$, and finally normalize the second pivot with $R_2 \leftarrow -\frac{1}{3}R_2$:
$$\begin{bmatrix} 1 & 0 & 0 & -1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
The matrix is in ebt, hence
$$a = -1, \qquad b = 2, \qquad c = 3.$$
