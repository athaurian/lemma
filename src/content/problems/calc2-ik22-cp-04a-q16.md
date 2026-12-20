---
id: "calc2-ik22-cp-04a-q16"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 16
question_label: "A16"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q16.py"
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

$$\frac{y^{2}}{25} - \frac{x^{2}}{9} = 1$$

## Hint

The positive denominator is under $y^{2}$, so the transverse axis is vertical.

## Solution

The equation is in the form $\frac{y^{2}}{a^{2}} - \frac{x^{2}}{b^{2}} = 1$ with $a^{2} = 25$ and $b^{2} = 9$. The denominators have opposite signs, so this is a hyperbola with a vertical transverse axis. Then

$$c^{2} = a^{2} + b^{2} = 25 + 9 = 34, \qquad c = \sqrt{34}.$$

The asymptotes are $y = \pm \frac{a}{b}x$:

$$y = \pm \frac{5}{3}x.$$

- Type: hyperbola.
- Vertices: $(0, \pm 5)$.
- Foci: $(0, \pm \sqrt{34})$.
- Asymptotes: $y = \pm \frac{5}{3}x$.

![Hyperbola y^2/25 - x^2/9 = 1 with vertices at 0, +/-5, foci at 0, +/-sqrt 34, and dashed asymptotes y = +/-5x/3](/diagrams/calc2-ik22-cp-04a-q16-fig1.svg)