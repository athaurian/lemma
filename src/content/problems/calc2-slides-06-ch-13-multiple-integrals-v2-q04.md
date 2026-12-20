---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q04"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 4
question_label: "Example 2 (Section 13.3)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Evaluate the iterated integral
$$\int_0^1\int_0^{y^2}2ye^x\,dx\,dy.$$

## Hint

The inner limits depend on $y$. Integrate $2ye^x$ with respect to $x$ first, then integrate the resulting function of $y$.

## Solution

The region of integration is $0\le x\le y^2$, $0\le y\le 1$. Integrating with respect to $x$ first,
$$\int_0^1\int_0^{y^2}2ye^x\,dx\,dy = \int_0^1\left[\int_0^{y^2}2ye^x\,dx\right]dy = \int_0^1\left[2ye^x\right]_0^{y^2}dy = \int_0^1 (2ye^{y^2}-2ye^0)\,dy.$$
Split the integrand:
$$= \int_0^1 e^{y^2}(2y\,dy)-2\int_0^1 y\,dy = \left[e^{y^2}\right]_0^1-2\left[\frac{y^2}{2}\right]_0^1 = e-1-2\left(\frac{1}{2}\right) = e-2.$$
