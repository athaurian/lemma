---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 7
question_label: "Contoh spl dengan matriks bentuk ebt"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Matriks diperbesar spl dalam bentuk ebt:
$$\begin{bmatrix} 1 & 0 & 0 & -5 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \end{bmatrix}.$$
Dari matriks bentuk ebt di atas, sajikan spl dalam bentuk persamaan-persamaan biasa dan tentukan penyelesaiannya.

## Hint

Each row is one equation. A row with a leading 1 and zeros elsewhere isolates a single unknown.

## Solution

Reading the rows as equations:
$$\begin{aligned} 1x_1 + 0x_2 + 0x_3 &= -5 \\ 0x_1 + 1x_2 + 0x_3 &= 0 \\ 0x_1 + 0x_2 + 1x_3 &= 1 \end{aligned}$$
that is
$$x_1 = -5, \qquad x_2 = 0, \qquad x_3 = 1.$$
There is exactly one solution, $(-5, 0, 1)$.
