---
id: "calc2-slides-08-multiple-integrals-q07"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 7
question_label: "Example 3 (Section 13.4)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q07.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 27)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
  - "Figure 8 is a vector drawing and is not reproduced; the solid is fully described in the statement."
---

## Problem

Find the volume of the solid under the surface $z=x^2+y^2$, above the $xy$-plane, and inside the cylinder $x^2+y^2=2y$ (Figure 8).

## Hint

In polar coordinates the cylinder is $r=2\sin\theta$ and the surface is $z=r^2$. The solid is symmetric about the $y$-axis, so double the volume over the first quadrant.

## Solution

From symmetry, we can double the volume in the first octant. When $x=r\cos\theta$ and $y=r\sin\theta$, the equation of the surface becomes $z=r^2$ and that of the cylinder becomes $r^2=2r\sin\theta$, that is, $r=2\sin\theta$. Let $S$ denote the part of the region in the first quadrant, $0\le\theta\le\pi/2$. The required volume $V$ is

$$V = 2\iint_S (x^2+y^2)\,dA = 2\int_0^{\pi/2}\int_0^{2\sin\theta} r^2\cdot r\,dr\,d\theta$$

$$= 2\int_0^{\pi/2}\left[\frac{r^4}{4}\right]_0^{2\sin\theta}d\theta = 8\int_0^{\pi/2}\sin^4\theta\,d\theta.$$

Using $\sin^4\theta = \frac{3}{8}-\frac{1}{2}\cos 2\theta+\frac{1}{8}\cos 4\theta$,

$$\int_0^{\pi/2}\sin^4\theta\,d\theta = \frac{3}{8}\cdot\frac{\pi}{2} = \frac{3\pi}{16},$$

so

$$V = 8\left(\frac{3}{8}\cdot\frac{\pi}{2}\right) = \frac{3\pi}{2}.$$
