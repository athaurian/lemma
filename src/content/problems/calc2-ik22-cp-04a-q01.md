---
id: "calc2-ik22-cp-04a-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 1
question_label: "A1"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP04A - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (7-9 Maret 2023) as 2022/2023 Even."
  - "The source asks for a sketch but prints none. The sketch is derived from the computed conic parameters, drawn as monochrome TikZ, and checked as a rasterized SVG."
---

## Problem

Bagian A

Tentukan jenisnya, titik fokus, dan titik verteks irisan kerucut berikut, kemudian gambarkan. Bila merupakan hiperbola, tentukan pula persamaan asimtot-nya.

$$16x^{2} + 4y^{2} = 32$$

## Hint

Bring the equation to standard form by dividing by the constant on the right, then compare the denominators to decide the type and the direction of the major axis.

## Solution

Divide both sides by $32$:

$$\frac{x^{2}}{2} + \frac{y^{2}}{8} = 1.$$

Both denominators are positive and the larger one is under $y^{2}$, so the curve is an ellipse with a vertical major axis, $a^{2} = 8$ and $b^{2} = 2$. Then

$$c^{2} = a^{2} - b^{2} = 8 - 2 = 6, \qquad c = \sqrt{6}.$$

- Type: ellipse.
- Vertices (major axis): $(0, \pm 2\sqrt{2})$.
- Foci: $(0, \pm \sqrt{6})$.
- Co-vertices (minor axis): $(\pm \sqrt{2}, 0)$.

![Ellipse 16x^2 + 4y^2 = 32 with vertices on the y-axis at 0, +/-2 sqrt 2 and foci at 0, +/-sqrt 6](/diagrams/calc2-ik22-cp-04a-q01-fig1.svg)