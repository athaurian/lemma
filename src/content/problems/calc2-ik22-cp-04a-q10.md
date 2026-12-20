---
id: "calc2-ik22-cp-04a-q10"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 10
question_label: "A10"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q10.py"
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

$$2x = -y^{2}$$

## Hint

Rewrite it as $y^{2} = -2x$ and match with $y^{2} = 4px$.

## Solution

Rewrite the equation as

$$y^{2} = -2x.$$

This is a parabola with a horizontal axis. Comparing with $y^{2} = 4px$ gives

$$4p = -2, \qquad p = -\frac{1}{2}.$$

Because $p < 0$ the parabola opens to the left.

- Type: parabola.
- Vertex: $(0, 0)$.
- Focus: $(p, 0) = \left(-\frac{1}{2}, 0\right)$.
- Directrix: $x = -p = \frac{1}{2}$.

![Parabola 2x = -y^2 opening to the left with vertex at the origin, focus at -1/2, 0, and dashed directrix x = 1/2](/diagrams/calc2-ik22-cp-04a-q10-fig1.svg)