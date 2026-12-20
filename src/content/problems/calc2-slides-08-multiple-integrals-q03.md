---
id: "calc2-slides-08-multiple-integrals-q03"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 3
question_label: "Example 1 (Section 13.3)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Evaluate the iterated integral

$$\int_3^5\int_{-x}^{x^2}(4x+10y)\,dy\,dx.$$

## Hint

Integrate in $y$ first, treating $x$ as fixed, then evaluate the resulting polynomial in $x$ on $[3,5]$.

## Solution

We first perform the inner integration in $y$, thinking of $x$ as constant:

$$\int_{-x}^{x^2}(4x+10y)\,dy = \left[4xy+5y^2\right]_{-x}^{x^2} = \left(4x^3+5x^4\right)-\left(-4x^2+5x^2\right) = 5x^4+4x^3-x^2.$$

Therefore

$$\int_3^5\left(5x^4+4x^3-x^2\right)dx = \left[x^5+x^4-\frac{x^3}{3}\right]_3^5 = \frac{10{,}180}{3} = 3393\frac{1}{3}.$$
