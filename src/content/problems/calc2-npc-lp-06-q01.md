---
id: "calc2-npc-lp-06-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 1
question_label: "A1"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$x^{2} = 16y$$

## Hint

Match the equation to the standard form $x^{2} = 4py$ to read off $p$. With the vertex at the origin, the focus and the directrix follow from $p$.

## Solution

The equation has the standard form $x^{2} = 4py$ of a parabola with vertex at the origin and a vertical axis of symmetry. Matching coefficients,

$$4p = 16 \quad\Longrightarrow\quad p = 4.$$

Since $p > 0$, the parabola opens upward.

- Type: parabola.
- Vertex: $(0, 0)$.
- Focus: $(0, p) = (0, 4)$.
- Directrix: $y = -p$, that is $y = -4$.

![Parabola x^2 = 16y opening upward, with focus at (0, 4) and directrix y = -4](/diagrams/calc2-npc-lp-06-q01-fig1.svg)
