---
id: "calc1-slides-05-integral-tak-tentu-q09"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 05 Integral Tak Tentu"
paper_slug: "calc1-slides-05-integral-tak-tentu"
question_number: 9
question_label: "Latihan 4"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-05-integral-tak-tentu-q09.py"
source_files:
  - "calc_01/slides/05_integral_tak_tentu.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The text layer drops the parentheses on this slide. The grouping was recovered from the vector-drawn brackets in the PDF."
---

## Problem

Selesaikan integral tak tentu berikut:

$$\int (x^2 + 4)^{10} x\,dx$$

## Hint

Substitute $g(x) = x^2 + 4$, so $g'(x) = 2x$ and $x\,dx = \dfrac{1}{2}g'(x)\,dx$.

## Solution

Let $g(x) = x^2 + 4$. Then $g'(x) = 2x$, so $x\,dx = \dfrac{1}{2}g'(x)\,dx$ and

$$\int (x^2 + 4)^{10} x\,dx = \frac{1}{2}\int g(x)^{10} g'(x)\,dx = \frac{1}{2}\cdot\frac{g(x)^{11}}{11} + C = \boxed{\frac{(x^2 + 4)^{11}}{22} + C}.$$
