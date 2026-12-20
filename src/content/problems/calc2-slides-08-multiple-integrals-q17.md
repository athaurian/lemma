---
id: "calc2-slides-08-multiple-integrals-q17"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 17
question_label: "Example 2 (Section 13.8)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q17.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 53)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
  - "Figure 5 is a vector drawing and is not reproduced; the solid is fully described by the bounding surfaces."
---

## Problem

Find the volume of the solid region $S$ in the first octant bounded above by the paraboloid $z=4-x^2-y^2$, and laterally by the cylinder $x^2+y^2=2x$, as shown in Figure 5.

## Hint

In cylindrical coordinates the cylinder is $r=2\cos\theta$ and the paraboloid is $z=4-r^2$, with $0\le\theta\le\pi/2$ in the first octant.

## Solution

In cylindrical coordinates, the paraboloid is $z=4-r^2$ and the cylinder is $r^2=2r\cos\theta$, that is, $r=2\cos\theta$. The $z$-variable runs from the $xy$-plane up to the paraboloid, that is, from $0$ to $4-r^2$. The footprint of the solid in the $xy$-plane suggests that for a fixed $\theta$, $r$ goes from $0$ to $2\cos\theta$. Finally, $\theta$ goes from $0$ to $\pi/2$. Thus,

$$V = \iiint_S 1\,dV = \int_0^{\pi/2}\int_0^{2\cos\theta}\int_0^{4-r^2} r\,dz\,dr\,d\theta = \int_0^{\pi/2}\int_0^{2\cos\theta} r(4-r^2)\,dr\,d\theta$$

$$= \int_0^{\pi/2}\left[2r^2-\frac{1}{4}r^4\right]_0^{2\cos\theta}d\theta = \int_0^{\pi/2}\left(8\cos^2\theta-4\cos^4\theta\right)d\theta.$$

Using $\int_0^{\pi/2}\cos^2\theta\,d\theta = \frac{\pi}{4}$ and $\int_0^{\pi/2}\cos^4\theta\,d\theta = \frac{3\pi}{16}$,

$$V = 8\cdot\frac{\pi}{4} - 4\cdot\frac{3\pi}{16} = 2\pi - \frac{3\pi}{4} = \frac{5\pi}{4}.$$
