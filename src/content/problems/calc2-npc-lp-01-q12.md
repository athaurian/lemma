---
id: "calc2-npc-lp-01-q12"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 12
question_label: "12"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $\frac{dy}{dx}$:

$$3x^2y - 2xy^2 = 3 + x^5 - y^4$$

## Hint

Differentiate both sides implicitly with respect to $x$, remembering that $y$ is a function of $x$.

## Solution

Differentiate term by term, using the product rule on $3x^2y$ and on $2xy^2$:

$$\frac{d}{dx}(3x^2y) = 6xy + 3x^2y', \qquad \frac{d}{dx}(2xy^2) = 2y^2 + 4xyy',$$

and the right-hand side gives $5x^4 - 4y^3y'$. Hence

$$6xy + 3x^2y' - 2y^2 - 4xyy' = 5x^4 - 4y^3y'.$$

Collect the $y'$ terms on one side:

$$y'\left(3x^2 - 4xy + 4y^3\right) = 5x^4 - 6xy + 2y^2,$$

so

$$\boxed{\frac{dy}{dx} = \frac{5x^4 - 6xy + 2y^2}{3x^2 - 4xy + 4y^3}}.$$
