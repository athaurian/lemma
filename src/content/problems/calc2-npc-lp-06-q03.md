---
id: "calc2-npc-lp-06-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 3
question_label: "A3"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$y^{2} = -20x$$

## Hint

Match the equation to the standard form $y^{2} = 4px$. A negative $p$ flips the opening direction to the left and puts the focus on the negative $x$-axis.

## Solution

The equation has the standard form $y^{2} = 4px$ of a parabola with vertex at the origin and a horizontal axis of symmetry. Matching coefficients,

$$4p = -20 \quad\Longrightarrow\quad p = -5.$$

Since $p < 0$, the parabola opens to the left.

- Type: parabola.
- Vertex: $(0, 0)$.
- Focus: $(p, 0) = (-5, 0)$.
- Directrix: $x = -p$, that is $x = 5$.

![Parabola y^2 = -20x opening to the left, with focus at (-5, 0) and directrix x = 5](/diagrams/calc2-npc-lp-06-q03-fig1.svg)
