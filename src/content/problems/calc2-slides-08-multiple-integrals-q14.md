---
id: "calc2-slides-08-multiple-integrals-q14"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 14
question_label: "Example 1 (Section 13.7)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q14.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 44)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Evaluate

$$\iiint_B x^2yz\,dV,$$

where $B$ is the box

$$B = \{(x,y,z): 1\le x\le 2,\ 0\le y\le 1,\ 0\le z\le 2\}.$$

## Hint

On a box the triple integral is an iterated integral with constant limits, and the integrand is a product, so each variable can be integrated in turn.

## Solution

$$\iiint_B x^2yz\,dV = \int_0^2\int_0^1\int_1^2 x^2yz\,dx\,dy\,dz$$

$$= \int_0^2\int_0^1\left[\frac{1}{3}x^3yz\right]_1^2 dy\,dz = \int_0^2\int_0^1\frac{7}{3}yz\,dy\,dz$$

$$= \frac{7}{3}\int_0^2\left[\frac{1}{2}y^2z\right]_0^1 dz = \frac{7}{3}\int_0^2\frac{1}{2}z\,dz = \frac{7}{6}\left[\frac{z^2}{2}\right]_0^2 = \frac{7}{3}.$$

Every one of the six possible orders of integration yields the answer $\frac{7}{3}$.
