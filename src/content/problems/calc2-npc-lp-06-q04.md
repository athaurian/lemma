---
id: "calc2-npc-lp-06-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 4
question_label: "A4"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$x^{2} = -6y$$

## Hint

Match the equation to the standard form $x^{2} = 4py$. A negative $p$ flips the opening direction downward and puts the focus on the negative $y$-axis.

## Solution

The equation has the standard form $x^{2} = 4py$ of a parabola with vertex at the origin and a vertical axis of symmetry. Matching coefficients,

$$4p = -6 \quad\Longrightarrow\quad p = -\frac{3}{2}.$$

Since $p < 0$, the parabola opens downward.

- Type: parabola.
- Vertex: $(0, 0)$.
- Focus: $(0, p) = \left(0, -\frac{3}{2}\right)$.
- Directrix: $y = -p$, that is $y = \frac{3}{2}$.

![Parabola x^2 = -6y opening downward, with focus at (0, -3/2) and directrix y = 3/2](/diagrams/calc2-npc-lp-06-q04-fig1.svg)
