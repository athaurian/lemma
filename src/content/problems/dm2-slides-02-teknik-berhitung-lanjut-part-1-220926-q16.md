---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q16"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 16
question_label: "Latihan"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q16.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 40)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise with the worked answer left as placeholders ('?'). The deck prints no academic year, term, or point weights."
---

## Problem

Tentukan solusi umum untuk relasi rekurensi $x_n = 3x_{n-2} - 2x_{n-3}$, untuk $n > 2$ dimana $x_0 = 1$, $x_1 = 7$, dan $x_2 = 4$.

## Hint

Write the characteristic equation $r^3 - 3r + 2 = 0$, factor it, and fit three constants to the three initial values.

## Solution

Persamaan karakteristik: $r^3 - 3r + 2 = 0$, that is $(r-1)^2(r+2) = 0$. Akar-akarnya: $r_1 = 1$ with multiplicity 2 and $r_2 = -2$ with multiplicity 1.

Bentuk solusi umum:
$$x_n = (A + Bn)1^n + C(-2)^n = A + Bn + C(-2)^n.$$

From the initial conditions,
$$A + C = 1, \qquad A + B - 2C = 7, \qquad A + 2B + 4C = 4.$$
Solving gives $A = 2$, $B = 3$ and $C = -1$. Therefore
$$x_n = \boxed{2 + 3n - (-2)^n}.$$