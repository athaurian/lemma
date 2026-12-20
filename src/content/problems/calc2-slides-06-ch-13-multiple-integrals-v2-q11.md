---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q11"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 11
question_label: "Example 2 (Section 13.5)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (p. 36)"
rubric_files: []
references:
  - kind: "problem"
    label: "Example 1 (Section 13.5)"
    id: "calc2-slides-06-ch-13-multiple-integrals-v2-q10"
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find the center of mass of the lamina of Example 1.

## Hint

Use the mass from Example 1 and compute the moments $M_y=\iint_S x\delta\,dA$ and $M_x=\iint_S y\delta\,dA$. Then $\bar x=M_y/m$ and $\bar y=M_x/m$.

## Solution

In Example 1, we showed that the mass $m$ of this lamina is $\frac{768}{5}$. The moments $M_y$ and $M_x$ with respect to the $y$-axis and $x$-axis are
$$M_y = \iint_S x\delta(x,y)\,dA = \int_0^8\int_0^{x^{2/3}}x^2y\,dy\,dx = \frac{1}{2}\int_0^8 x^{10/3}\,dx = \frac{12{,}288}{13}\approx 945.23,$$
$$M_x = \iint_S y\delta(x,y)\,dA = \int_0^8\int_0^{x^{2/3}}xy^2\,dy\,dx = \frac{1}{3}\int_0^8 x^3\,dx = \frac{1024}{3}\approx 341.33.$$
We conclude that
$$\bar x = \frac{M_y}{m} = \frac{80}{13}\approx 6.15,\qquad \bar y = \frac{M_x}{m} = \frac{20}{9}\approx 2.22.$$
The center of mass lies in the upper-right portion of $S$, which is to be expected since a lamina with density $\delta(x,y)=xy$ gets heavier as the distance from the $x$- and $y$-axes increases.
