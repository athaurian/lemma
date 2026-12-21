---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 9
question_label: "Spl tidak konsisten"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Matriks augmented spl dalam bentuk ebt:
$$\begin{bmatrix} 1 & 1 & 5 & 0 \\ 0 & 1 & 8 & 4 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$
Latihan: sajikan dalam bentuk spl himpunan persamaan-persamaan, lalu tentukan apakah spl konsisten.

## Hint

Translate each row into an equation. Pay attention to a row whose coefficient part is all zero.

## Solution

The rows give
$$\begin{aligned} x_1 + x_2 + 5x_3 &= 0 \\ x_2 + 8x_3 &= 4 \\ 0x_1 + 0x_2 + 0x_3 &= 1. \end{aligned}$$
The third equation reads $0 = 1$, which no values of $x_1, x_2, x_3$ can satisfy. The system is therefore inconsistent and has no solution.
