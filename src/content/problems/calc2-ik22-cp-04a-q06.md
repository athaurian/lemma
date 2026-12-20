---
id: "calc2-ik22-cp-04a-q06"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 6
question_label: "A6"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q06.py"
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

$$\frac{x^{2}}{16} - \frac{y^{2}}{4} = 1$$

## Hint

The equation is already in standard form. Opposite signs on the denominators mean a hyperbola, and the positive one is under $x^{2}$.

## Solution

The equation is already in the form $\frac{x^{2}}{a^{2}} - \frac{y^{2}}{b^{2}} = 1$, with $a^{2} = 16$ and $b^{2} = 4$. The denominators have opposite signs, so this is a hyperbola with a horizontal transverse axis. Then

$$c^{2} = a^{2} + b^{2} = 16 + 4 = 20, \qquad c = 2\sqrt{5}.$$

The asymptotes are $y = \pm \frac{b}{a}x = \pm \frac{2}{4}x$:

$$y = \pm \frac{1}{2}x.$$

- Type: hyperbola.
- Vertices: $(\pm 4, 0)$.
- Foci: $(\pm 2\sqrt{5}, 0)$.
- Asymptotes: $y = \pm \frac{1}{2}x$.

![Hyperbola x^2/16 - y^2/4 = 1 with vertices at +/-4, 0, foci at +/-2 sqrt 5, 0, and dashed asymptotes y = +/-x/2](/diagrams/calc2-ik22-cp-04a-q06-fig1.svg)