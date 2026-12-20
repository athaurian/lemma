---
id: "calc2-ik22-cp-04a-q17"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 17
question_label: "A17"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q17.py"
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

$$x^{2} - y^{2} = 100$$

## Hint

Divide by $100$. Equal denominators give a rectangular hyperbola with asymptotes $y = \pm x$.

## Solution

Divide both sides by $100$:

$$\frac{x^{2}}{100} - \frac{y^{2}}{100} = 1.$$

This is a hyperbola with a horizontal transverse axis, $a^{2} = 100$ and $b^{2} = 100$. Then

$$c^{2} = a^{2} + b^{2} = 200, \qquad c = 10\sqrt{2}.$$

The asymptotes are $y = \pm \frac{b}{a}x = \pm x$.

- Type: hyperbola.
- Vertices: $(\pm 10, 0)$.
- Foci: $(\pm 10\sqrt{2}, 0)$.
- Asymptotes: $y = \pm x$.

![Hyperbola x^2 - y^2 = 100 with vertices at +/-10, 0, foci at +/-10 sqrt 2, 0, and dashed asymptotes y = +/-x](/diagrams/calc2-ik22-cp-04a-q17-fig1.svg)