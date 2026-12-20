---
id: "calc2-slides-08-multiple-integrals-q12"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 12
question_label: "Example 3 (Section 13.5)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q12.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 37)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
  - "Figure 4 is a vector drawing and is not reproduced."
---

## Problem

Find the center of mass of a lamina in the shape of a quarter-circle of radius $a$ whose density is proportional to the distance from the center of the circle (Figure 4).

## Hint

With $\delta(x,y)=k\sqrt{x^2+y^2}=kr$, polar coordinates turn both the region and the density into simple expressions.

## Solution

By hypothesis, $\delta(x,y)=k\sqrt{x^2+y^2}$, where $k$ is a constant. The shape of $S$ suggests the use of polar coordinates, with $0\le r\le a$ and $0\le\theta\le\pi/2$.

$$m = \iint_S k\sqrt{x^2+y^2}\,dA = k\int_0^{\pi/2}\int_0^a r\cdot r\,dr\,d\theta = k\int_0^{\pi/2}\frac{a^3}{3}\,d\theta = \frac{k\pi a^3}{6}.$$

Also,

$$M_y = \iint_S xk\sqrt{x^2+y^2}\,dA = k\int_0^{\pi/2}\int_0^a (r\cos\theta)r^2\,dr\,d\theta = k\int_0^{\pi/2}\frac{a^4}{4}\cos\theta\,d\theta = \left[\frac{ka^4}{4}\sin\theta\right]_0^{\pi/2} = \frac{ka^4}{4}.$$

We conclude that

$$\bar x = \frac{M_y}{m} = \frac{ka^4/4}{k\pi a^3/6} = \frac{3a}{2\pi}.$$

Because of the symmetry of the lamina, we recognize that $\bar y = \bar x$, so no further calculation is needed.
