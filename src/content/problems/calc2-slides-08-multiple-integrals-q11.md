---
id: "calc2-slides-08-multiple-integrals-q11"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 11
question_label: "Example 2 (Section 13.5)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q11.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 36)"
rubric_files: []
references:
  - kind: "problem"
    label: "Example 1 (Section 13.5)"
    id: "calc2-slides-08-multiple-integrals-q10"
    excerpt: 'A lamina with density $\delta(x,y)=xy$ is bounded by the $x$-axis, the line $x=8$, and the curve $y=x^{2/3}$.'
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find the center of mass of the lamina of Example 1.

## Hint

Compute the moments $M_y=\iint x\delta\,dA$ and $M_x=\iint y\delta\,dA$ with the density $\delta(x,y)=xy$, then divide each by the mass $m$.

## Solution

In Example 1, we showed that the mass $m$ of this lamina is $\frac{768}{5}$. The moments $M_y$ and $M_x$ with respect to the $y$-axis and $x$-axis are

$$M_y = \iint_S x\delta(x,y)\,dA = \int_0^8\int_0^{x^{2/3}} x^2y\,dy\,dx = \frac{1}{2}\int_0^8 x^{10/3}\,dx = \frac{12{,}288}{13} \approx 945.23,$$

$$M_x = \iint_S y\delta(x,y)\,dA = \int_0^8\int_0^{x^{2/3}} xy^2\,dy\,dx = \frac{1}{3}\int_0^8 x^3\,dx = \frac{1024}{3} \approx 341.33.$$

We conclude that

$$\bar x = \frac{M_y}{m} = \frac{80}{13} \approx 6.15, \qquad \bar y = \frac{M_x}{m} = \frac{20}{9} \approx 2.22.$$
