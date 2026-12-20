---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q15"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 15
question_label: "Example 2 (Section 13.7)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q15.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (p. 46)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Evaluate the iterated integral
$$\int_{-2}^5\int_0^{3x}\int_y^{x+2}4\,dz\,dy\,dx.$$

## Hint

The innermost integral is with respect to $z$, then $y$, then $x$. Work from the inside out.

## Solution

$$\int_{-2}^5\int_0^{3x}\int_y^{x+2}4\,dz\,dy\,dx = \int_{-2}^5\int_0^{3x}\left(\int_y^{x+2}4\,dz\right)dy\,dx = \int_{-2}^5\int_0^{3x}[4z]_y^{x+2}dy\,dx$$
$$= \int_{-2}^5\int_0^{3x}(4x-4y+8)\,dy\,dx = \int_{-2}^5\left[4xy-2y^2+8y\right]_0^{3x}dx$$
$$= \int_{-2}^5(-6x^2+24x)\,dx = \left[-2x^3+12x^2\right]_{-2}^5 = 50-64 = -14.$$
