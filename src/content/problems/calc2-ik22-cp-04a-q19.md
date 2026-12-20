---
id: "calc2-ik22-cp-04a-q19"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 19
question_label: "A19"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q19.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP04A - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
audit_notes:
  - "The source asks for a sketch but prints none. The sketch is derived from the computed conic parameters, drawn as monochrome TikZ, and checked as a rasterized SVG."
---

## Problem

Bagian A

Tentukan jenisnya, titik fokus, dan titik verteks irisan kerucut berikut, kemudian gambarkan. Bila merupakan hiperbola, tentukan pula persamaan asimtot-nya.

$$x^{2} = y + 1$$

## Hint

Rewrite it as $y = x^{2} - 1$, then match with $(x - h)^{2} = 4p(y - k)$.

## Solution

Rewrite the equation:

$$y = x^{2} - 1 \implies x^{2} = y + 1 \implies x^{2} = 1\cdot(y + 1).$$

This is $(x - h)^{2} = 4p(y - k)$ with

$$h = 0, \qquad k = -1, \qquad 4p = 1, \qquad p = \frac{1}{4}.$$

The axis is vertical and $p > 0$, so the parabola opens upward.

- Type: parabola.
- Vertex: $(0, -1)$.
- Focus: $\left(0, -1 + \frac{1}{4}\right) = \left(0, -\frac{3}{4}\right)$.
- Directrix: $y = -1 - \frac{1}{4} = -\frac{5}{4}$.

![Parabola x^2 = y + 1 opening upward with vertex at 0, -1, focus at 0, -3/4, and dashed directrix y = -5/4](/diagrams/calc2-ik22-cp-04a-q19-fig1.svg)