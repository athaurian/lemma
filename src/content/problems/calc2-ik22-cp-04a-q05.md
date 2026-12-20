---
id: "calc2-ik22-cp-04a-q05"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 5
question_label: "A5"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q05.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP04A - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
audit_notes:
  - "The source asks for a sketch but prints none. The sketch is derived from the computed conic parameters, drawn as monochrome TikZ, and checked as a rasterized SVG."
  - "The scanned submission CP04A.pdf works this item with the same data (foci (2 sqrt 3, 0), vertices (4, 0)). It is a student answer, not an official key, so the item stays computed-verified."
---

## Problem

Bagian A

Tentukan jenisnya, titik fokus, dan titik verteks irisan kerucut berikut, kemudian gambarkan. Bila merupakan hiperbola, tentukan pula persamaan asimtot-nya.

$$\frac{x^{2}}{16} + \frac{y^{2}}{4} = 1$$

## Hint

The equation is already in standard form. Compare the denominators to find the major axis.

## Solution

The equation is already in the form $\frac{x^{2}}{a^{2}} + \frac{y^{2}}{b^{2}} = 1$. Both denominators are positive and the larger one is under $x^{2}$, so this is an ellipse with a horizontal major axis, $a^{2} = 16$ and $b^{2} = 4$. Then

$$c^{2} = a^{2} - b^{2} = 16 - 4 = 12, \qquad c = 2\sqrt{3}.$$

- Type: ellipse.
- Vertices (major axis): $(\pm 4, 0)$.
- Foci: $(\pm 2\sqrt{3}, 0)$.
- Co-vertices (minor axis): $(0, \pm 2)$.

![Ellipse x^2/16 + y^2/4 = 1 with vertices at +/-4, 0 and foci at +/-2 sqrt 3, 0](/diagrams/calc2-ik22-cp-04a-q05-fig1.svg)