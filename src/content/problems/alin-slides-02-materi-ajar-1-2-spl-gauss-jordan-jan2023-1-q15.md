---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 15
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 48)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 3: eliminasi Gauss-Jordan.

Tentukan penyelesaian spl berikut ini dengan eliminasi Gauss-Jordan:
$$\begin{aligned} x - 2y &= 4 \\ 2x - 4y &= 5 \end{aligned}$$
Matriks augmented spl direduksi.

## Hint

Reduce to ebt and watch the second row. A row of the form $[0\ 0\ |\ c]$ with $c \neq 0$ has no solution.

## Solution

The augmented matrix is
$$\begin{bmatrix} 1 & -2 & 4 \\ 2 & -4 & 5 \end{bmatrix}.$$
With $R_2 \leftarrow R_2 - 2R_1$:
$$\begin{bmatrix} 1 & -2 & 4 \\ 0 & 0 & -3 \end{bmatrix},$$
and with $R_2 \leftarrow -\frac{1}{3}R_2$:
$$\begin{bmatrix} 1 & -2 & 4 \\ 0 & 0 & 1 \end{bmatrix}.$$
The second row is the equation $0x + 0y = 1$, which is impossible. The spl is tidak konsisten and has no solution.
