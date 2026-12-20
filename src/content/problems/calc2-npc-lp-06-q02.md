---
id: "calc2-npc-lp-06-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 2
question_label: "A2"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$y^{2} = 12x$$

## Hint

Match the equation to the standard form $y^{2} = 4px$ to read off $p$. With the vertex at the origin, the focus and the directrix follow from $p$.

## Solution

The equation has the standard form $y^{2} = 4px$ of a parabola with vertex at the origin and a horizontal axis of symmetry. Matching coefficients,

$$4p = 12 \quad\Longrightarrow\quad p = 3.$$

Since $p > 0$, the parabola opens to the right.

- Type: parabola.
- Vertex: $(0, 0)$.
- Focus: $(p, 0) = (3, 0)$.
- Directrix: $x = -p$, that is $x = -3$.

![Parabola y^2 = 12x opening to the right, with focus at (3, 0) and directrix x = -3](/diagrams/calc2-npc-lp-06-q02-fig1.svg)
