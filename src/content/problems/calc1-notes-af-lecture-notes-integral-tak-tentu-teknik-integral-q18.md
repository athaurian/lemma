---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q18"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 18
question_label: "Latihan 3 (p. 12)"
points: null
language: "id"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q18.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int \arctan(3x)\,dx$$

## Hint

Integrate by parts with $u = \arctan(3x)$ and $dv = dx$.

## Solution

Integrate by parts with $u = \arctan(3x)$, $dv = dx$, so $du = \dfrac{3\,dx}{1+9x^2}$ and $v = x$:

$$\int \arctan(3x)\,dx = x\arctan(3x) - \int \frac{3x}{1+9x^2}\,dx.$$

For the remaining integral let $w = 1+9x^2$, $dw = 18x\,dx$:

$$\int \frac{3x}{1+9x^2}\,dx = \frac{1}{6}\int\frac{dw}{w} = \frac{1}{6}\ln(1+9x^2).$$

Hence

$$\int \arctan(3x)\,dx = \boxed{x\arctan(3x) - \frac{1}{6}\ln(1+9x^2) + C}.$$
