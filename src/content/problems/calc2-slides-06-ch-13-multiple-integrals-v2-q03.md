---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q03"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 3
question_label: "Example 1 (Section 13.3)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Evaluate the iterated integral
$$\int_3^5\int_{-x}^{x^2}(4x+10y)\,dy\,dx.$$

## Hint

The region is $y$-simple: for each fixed $x$, $y$ runs from $-x$ to $x^2$. Apply the inner integration formula over the general set.

## Solution

We first perform the inner integration with respect to $y$, temporarily thinking of $x$ as constant:
$$\int_3^5\int_{-x}^{x^2}(4x+10y)\,dy\,dx = \int_3^5\left[4xy+5y^2\right]_{-x}^{x^2}dx$$
$$= \int_3^5\left[(4x^3+5x^4)-(-4x^2+5x^2)\right]dx = \int_3^5 (5x^4+4x^3-x^2)\,dx$$
$$= \left[x^5+x^4-\frac{x^3}{3}\right]_3^5 = \frac{10{,}180}{3} = 3393\frac{1}{3}.$$
