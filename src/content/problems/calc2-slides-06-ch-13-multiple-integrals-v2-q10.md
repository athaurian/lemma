---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q10"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 10
question_label: "Example 1 (Section 13.5)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (p. 34)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

A lamina with density $\delta(x,y)=xy$ is bounded by the $x$-axis, the line $x=8$, and the curve $y=x^{2/3}$ (Figure 3). Find its total mass.

## Hint

The mass of a lamina is $\iint_S\delta(x,y)\,dA$. The region is $0\le x\le 8$, $0\le y\le x^{2/3}$.

## Solution

$$m = \iint_S xy\,dA = \int_0^8\int_0^{x^{2/3}}xy\,dy\,dx = \int_0^8\left[\frac{xy^2}{2}\right]_0^{x^{2/3}}dx = \frac{1}{2}\int_0^8 x^{7/3}\,dx = \frac{1}{2}\left[\frac{3}{10}x^{10/3}\right]_0^8 = \frac{768}{5} = 153.6.$$
