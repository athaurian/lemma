---
id: "calc2-slides-08-multiple-integrals-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 1
question_label: "Example 1 (Section 13.2)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Evaluate

$$\int_0^3\left[\int_1^2 (2x+3y)\,dx\right]dy.$$

## Hint

In the inner integral $y$ is a constant, so integrate in $x$ first, then in $y$.

## Solution

In the inner integration, $y$ is a constant, so

$$\int_1^2 (2x+3y)\,dx = \left[x^2+3yx\right]_1^2 = 4+6y-(1+3y) = 3+3y.$$

Consequently,

$$\int_0^3\left[\int_1^2 (2x+3y)\,dx\right]dy = \int_0^3 (3+3y)\,dy = \left[3y+\frac{3}{2}y^2\right]_0^3 = 9+\frac{27}{2} = \frac{45}{2}.$$
