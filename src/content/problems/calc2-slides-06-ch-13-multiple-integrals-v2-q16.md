---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q16"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 16
question_label: "Example 3 (Section 13.7)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (pp. 47-48)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Evaluate the triple integral of $f(x,y,z)=2xyz$ over the solid region $S$ in the first octant that is bounded by the parabolic cylinder $z=2-\frac{1}{2}x^2$ and the planes $z=0$, $y=x$, and $y=0$.

## Hint

The solid is $z$-simple, with projection $S_{xy}=\{(x,y):0\le x\le 2,\ 0\le y\le x\}$ in the $xy$-plane. Integrate $z$ first, then $y$, then $x$.

## Solution

The solid region $S$ is shown in Figure 4. $S$ is a $z$-simple set and its projection $S_{xy}$ in the $xy$-plane is $y$-simple (also $x$-simple). In the first integration, $x$ and $y$ are fixed. We integrate along a vertical line from $z=0$ to $z=2-x^2/2$. The result is then integrated over the set $S_{xy}$:
$$\iiint_S 2xyz\,dV = \int_0^2\int_0^x\int_0^{2-x^2/2}2xyz\,dz\,dy\,dx = \int_0^2\int_0^x\left[xyz^2\right]_0^{2-x^2/2}dy\,dx$$
$$= \int_0^2\int_0^x\left(4xy-2x^3y+\frac{1}{4}x^5y\right)dy\,dx = \int_0^2\left(2x^3-x^5+\frac{1}{8}x^7\right)dx = \frac{4}{3}.$$
