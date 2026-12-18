---
id: "calc1-slides-05-integral-tak-tentu-q10"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 05 Integral Tak Tentu"
paper_slug: "calc1-slides-05-integral-tak-tentu"
question_number: 10
question_label: "Latihan 5"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-05-integral-tak-tentu-q10.py"
source_files:
  - "calc_01/slides/05_integral_tak_tentu.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The text layer drops the radical on this slide. The root was recovered from the vector-drawn radical sign in the PDF."
---

## Problem

Selesaikan integral tak tentu berikut:

$$\int t\sqrt{t^2 - 4}\,dt$$

## Hint

Substitute $g(t) = t^2 - 4$, so $g'(t) = 2t$ and $t\,dt = \dfrac{1}{2}g'(t)\,dt$. Write the root as a power: $\sqrt{g} = g^{1/2}$.

## Solution

Let $g(t) = t^2 - 4$. Then $g'(t) = 2t$ and $t\,dt = \dfrac{1}{2}g'(t)\,dt$, so

$$\int t\sqrt{t^2 - 4}\,dt = \frac{1}{2}\int g(t)^{1/2} g'(t)\,dt = \frac{1}{2}\cdot\frac{g(t)^{3/2}}{3/2} + C = \boxed{\frac{1}{3}\left(t^2 - 4\right)^{3/2} + C}.$$
