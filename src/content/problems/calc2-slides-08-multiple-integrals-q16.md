---
id: "calc2-slides-08-multiple-integrals-q16"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 16
question_label: "Example 3 (Section 13.7)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q16.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 47)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
  - "Figure 4 is a vector drawing and is not reproduced; the solid is fully described by the bounding surfaces."
---

## Problem

Evaluate the triple integral of $f(x,y,z)=2xyz$ over the solid region $S$ in the first octant that is bounded by the parabolic cylinder $z=2-\frac{1}{2}x^2$ and the planes $z=0$, $y=x$, and $y=0$.

## Hint

$S$ is $z$-simple with $0\le z\le 2-\frac{1}{2}x^2$, and its projection in the $xy$-plane is the triangle $0\le x\le 2$, $0\le y\le x$.

## Solution

The solid region $S$ is $z$-simple, and its projection $S_{xy}$ in the $xy$-plane is $y$-simple (also $x$-simple): $0\le x\le 2$, $0\le y\le x$. In the first integration, $x$ and $y$ are fixed and we integrate along a vertical line from $z=0$ to $z=2-\frac{1}{2}x^2$. The result is then integrated over $S_{xy}$:

$$\iiint_S 2xyz\,dV = \int_0^2\int_0^x\int_0^{2-x^2/2} 2xyz\,dz\,dy\,dx = \int_0^2\int_0^x\left[xyz^2\right]_0^{2-x^2/2}dy\,dx$$

$$= \int_0^2\int_0^x\left(4xy-2x^3y+\frac{1}{4}x^5y\right)dy\,dx = \int_0^2\left(2x^3-x^5+\frac{1}{8}x^7\right)dx = \left[\frac{x^4}{2}-\frac{x^6}{6}+\frac{x^8}{64}\right]_0^2 = \frac{4}{3}.$$
