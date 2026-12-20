---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 1
question_label: "Example 1 (Section 13.2)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Evaluate
$$\int_0^3\left[\int_1^2 (2x+3y)\,dx\right]dy.$$

## Hint

Integrate with respect to $x$ first, treating $y$ as a constant, then evaluate the outer integral.

## Solution

In the inner integration, $y$ is a constant, so
$$\int_1^2 (2x+3y)\,dx = \left[x^2+3yx\right]_1^2 = 4+6y-(1+3y) = 3+3y.$$
Consequently,
$$\int_0^3\left[\int_1^2 (2x+3y)\,dx\right]dy = \int_0^3 (3+3y)\,dy = \left[3y+\frac{3}{2}y^2\right]_0^3 = 9+\frac{27}{2} = \frac{45}{2}.$$
