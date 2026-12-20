---
id: "calc2-slides-08-multiple-integrals-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 2
question_label: "Example 2 (Section 13.2)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Evaluate

$$\int_1^2\left[\int_0^3 (2x+3y)\,dy\right]dx.$$

## Hint

The order of integration is reversed compared with the previous problem: integrate in $y$ first, keeping $x$ constant.

## Solution

We reversed the order of integration from Example 1, so we expect the same answer. First,

$$\int_0^3 (2x+3y)\,dy = \left[2xy+\frac{3}{2}y^2\right]_0^3 = 6x+\frac{27}{2}.$$

Thus,

$$\int_1^2\left[\int_0^3 (2x+3y)\,dy\right]dx = \int_1^2\left[6x+\frac{27}{2}\right]dx = \left[3x^2+\frac{27}{2}x\right]_1^2 = 12+27-\left(3+\frac{27}{2}\right) = \frac{45}{2}.$$
