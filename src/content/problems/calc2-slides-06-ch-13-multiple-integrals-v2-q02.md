---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 2
question_label: "Example 2 (Section 13.2)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Evaluate
$$\int_1^2\left[\int_0^3 (2x+3y)\,dy\right]dx.$$

## Hint

This is Example 1 with the order of integration reversed: integrate with respect to $y$ first.

## Solution

The inner integral, with $x$ held constant, is
$$\int_0^3 (2x+3y)\,dy = \left[2xy+\frac{3}{2}y^2\right]_0^3 = 6x+\frac{27}{2}.$$
Thus
$$\int_1^2\left[\int_0^3 (2x+3y)\,dy\right]dx = \int_1^2\left[6x+\frac{27}{2}\right]dx = \left[3x^2+\frac{27}{2}x\right]_1^2 = 12+27-\left(3+\frac{27}{2}\right) = \frac{45}{2}.$$
Reversing the order of integration does not change the value, as expected.
