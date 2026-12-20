---
id: "calc2-ik22-cp-04a-q08"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 8
question_label: "A8"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q08.py"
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

$$\frac{x^{2}}{7} + \frac{y^{2}}{4} = 1$$

## Hint

Both denominators are positive, so the curve is an ellipse. The larger denominator marks the major axis.

## Solution

The equation is already in the form $\frac{x^{2}}{a^{2}} + \frac{y^{2}}{b^{2}} = 1$ with $a^{2} = 7$ and $b^{2} = 4$. The larger denominator is under $x^{2}$, so the major axis is horizontal. Then

$$c^{2} = a^{2} - b^{2} = 7 - 4 = 3, \qquad c = \sqrt{3}.$$

- Type: ellipse.
- Vertices (major axis): $(\pm \sqrt{7}, 0)$.
- Foci: $(\pm \sqrt{3}, 0)$.
- Co-vertices (minor axis): $(0, \pm 2)$.

![Ellipse x^2/7 + y^2/4 = 1 with vertices at +/-sqrt 7, 0 and foci at +/-sqrt 3, 0](/diagrams/calc2-ik22-cp-04a-q08-fig1.svg)