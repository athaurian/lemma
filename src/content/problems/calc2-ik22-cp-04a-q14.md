---
id: "calc2-ik22-cp-04a-q14"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 14
question_label: "A14"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q14.py"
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

$$x^{2} + 9y^{2} = 9$$

## Hint

Divide by $9$ first to reach standard form.

## Solution

Divide both sides by $9$:

$$\frac{x^{2}}{9} + y^{2} = 1.$$

Both denominators are positive and the larger one is under $x^{2}$, so this is an ellipse with a horizontal major axis, $a^{2} = 9$ and $b^{2} = 1$. Then

$$c^{2} = a^{2} - b^{2} = 9 - 1 = 8, \qquad c = 2\sqrt{2}.$$

- Type: ellipse.
- Vertices (major axis): $(\pm 3, 0)$.
- Foci: $(\pm 2\sqrt{2}, 0)$.
- Co-vertices (minor axis): $(0, \pm 1)$.

![Ellipse x^2 + 9y^2 = 9 with vertices at +/-3, 0 and foci at +/-2 sqrt 2, 0](/diagrams/calc2-ik22-cp-04a-q14-fig1.svg)