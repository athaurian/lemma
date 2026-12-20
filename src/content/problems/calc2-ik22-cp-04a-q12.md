---
id: "calc2-ik22-cp-04a-q12"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 12
question_label: "A12"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q12.py"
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

$$y^{2} + 2y + 12x + 25 = 0$$

## Hint

Complete the square in $y$, then compare with $(y - k)^{2} = 4p(x - h)$.

## Solution

Complete the square in $y$:

$$y^{2} + 2y = (y + 1)^{2} - 1,$$

so the equation becomes

$$(y + 1)^{2} - 1 + 12x + 25 = 0 \implies (y + 1)^{2} = -12x - 24 = -12(x + 2).$$

This is $(y - k)^{2} = 4p(x - h)$ with

$$h = -2, \qquad k = -1, \qquad 4p = -12, \qquad p = -3.$$

The axis is horizontal and $p < 0$, so the parabola opens to the left.

- Type: parabola.
- Vertex: $(h, k) = (-2, -1)$.
- Focus: $(h + p, k) = (-5, -1)$.
- Directrix: $x = h - p = 1$.

![Parabola y^2 + 2y + 12x + 25 = 0 opening to the left with vertex at -2, -1, focus at -5, -1, and dashed directrix x = 1](/diagrams/calc2-ik22-cp-04a-q12-fig1.svg)