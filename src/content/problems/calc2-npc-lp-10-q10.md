---
id: "calc2-npc-lp-10-q10"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 10
question_label: "A10"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Diberikan fungsi peubah banyak $f(x,y)$, tentukan turunan parsial pertama $f_x(x,y)$, dan $f_y(x,y)$, serta turunan parsial kedua $f_{xx}(x,y)$, $f_{yy}(x,y)$, dan $f_{xy}(x,y)$.

$$f(x,y) = 3x^3y^2 - 5x^2 + 7y - 10$$

## Hint

Differentiate term by term, treating the other variable as a constant.

## Solution

Treating $y$ as a constant for $f_x$ and $x$ as a constant for $f_y$:

$$f_x = 9x^2y^2 - 10x, \qquad f_y = 6x^3y + 7.$$

Differentiating again:

$$f_{xx} = 18xy^2 - 10, \qquad f_{yy} = 6x^3, \qquad f_{xy} = 18x^2y.$$