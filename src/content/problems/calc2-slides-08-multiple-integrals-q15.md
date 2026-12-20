---
id: "calc2-slides-08-multiple-integrals-q15"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 15
question_label: "Example 2 (Section 13.7)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q15.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 46)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Evaluate the iterated integral

$$\int_{-2}^5\int_0^{3x}\int_y^{x+2}4\,dz\,dy\,dx.$$

## Hint

Work from the innermost integral outward: the $z$-limits depend on $y$ and $x$, the $y$-limits on $x$, and the $x$-limits are constants.

## Solution

$$\int_{-2}^5\int_0^{3x}\int_y^{x+2}4\,dz\,dy\,dx = \int_{-2}^5\int_0^{3x}\left(\int_y^{x+2}4\,dz\right)dy\,dx = \int_{-2}^5\int_0^{3x}\left[4z\right]_y^{x+2}dy\,dx$$

$$= \int_{-2}^5\int_0^{3x}(4x-4y+8)\,dy\,dx = \int_{-2}^5\left[4xy-2y^2+8y\right]_0^{3x}dx$$

$$= \int_{-2}^5(-6x^2+24x)\,dx = \left[-2x^3+12x^2\right]_{-2}^5 = -14.$$
