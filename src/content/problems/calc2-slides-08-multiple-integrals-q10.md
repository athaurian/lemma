---
id: "calc2-slides-08-multiple-integrals-q10"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 10
question_label: "Example 1 (Section 13.5)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q10.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 34)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
  - "Figure 3 is a vector drawing and is not reproduced; the lamina is fully described in the statement."
---

## Problem

A lamina with density $\delta(x,y)=xy$ is bounded by the $x$-axis, the line $x=8$, and the curve $y=x^{2/3}$ (Figure 3). Find its total mass.

## Hint

The lamina is the region $0\le x\le 8$, $0\le y\le x^{2/3}$. Its mass is $m=\iint_S \delta(x,y)\,dA$.

## Solution

$$m = \iint_S xy\,dA = \int_0^8\int_0^{x^{2/3}} xy\,dy\,dx = \int_0^8\left[\frac{xy^2}{2}\right]_0^{x^{2/3}}dx = \frac{1}{2}\int_0^8 x\cdot x^{4/3}\,dx = \frac{1}{2}\int_0^8 x^{7/3}\,dx.$$

Since $8^{10/3} = 2^{10} = 1024$,

$$m = \frac{1}{2}\left[\frac{3}{10}x^{10/3}\right]_0^8 = \frac{1}{2}\cdot\frac{3}{10}\cdot 1024 = \frac{768}{5} = 153.6.$$
