---
id: "calc2-slides-08-multiple-integrals-q04"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 4
question_label: "Example 2 (Section 13.3)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Evaluate the iterated integral

$$\int_0^1\int_0^{y^2} 2ye^x\,dx\,dy.$$

## Hint

The inner integral is in $x$. After it, the remaining factor $2y$ is exactly the derivative of $y^2$, which motivates the substitution $u=y^2$.

## Solution

$$\int_0^1\int_0^{y^2} 2ye^x\,dx\,dy = \int_0^1\left[\int_0^{y^2} 2ye^x\,dx\right]dy = \int_0^1\left[2ye^x\right]_0^{y^2}dy = \int_0^1\left(2ye^{y^2}-2ye^0\right)dy.$$

Split the last integral:

$$= \int_0^1 e^{y^2}(2y\,dy) - 2\int_0^1 y\,dy = \left[e^{y^2}\right]_0^1 - 2\left[\frac{y^2}{2}\right]_0^1 = e-1-2\left(\frac{1}{2}\right) = e-2.$$
