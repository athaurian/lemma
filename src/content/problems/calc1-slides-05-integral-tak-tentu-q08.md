---
id: "calc1-slides-05-integral-tak-tentu-q08"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 05 Integral Tak Tentu"
paper_slug: "calc1-slides-05-integral-tak-tentu"
question_number: 8
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-05-integral-tak-tentu-q08.py"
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

$$\int (x^3 + 6x)^5 (6x^2 + 12)\,dx$$

## Hint

Notice that $6x^2 + 12 = 2(3x^2 + 6)$ and that $3x^2 + 6$ is the derivative of $x^3 + 6x$. Use the generalized power rule with $g(x) = x^3 + 6x$.

## Solution

Let $g(x) = x^3 + 6x$. Then $g'(x) = 3x^2 + 6$ and

$$6x^2 + 12 = 2\left(3x^2 + 6\right) = 2g'(x).$$

The integral becomes

$$\int (x^3 + 6x)^5 (6x^2 + 12)\,dx = 2\int g(x)^5 g'(x)\,dx = 2\cdot\frac{g(x)^6}{6} + C = \boxed{\frac{(x^3 + 6x)^6}{3} + C}.$$
