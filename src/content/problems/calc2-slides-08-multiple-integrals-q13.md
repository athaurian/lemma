---
id: "calc2-slides-08-multiple-integrals-q13"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 13
question_label: "Example 2 (Section 13.6)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q13.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 40)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find the area of the surface $z=x^2+y^2$ below the plane $z=9$.

## Hint

For $z=f(x,y)$ the surface area over $S$ is $\iint_S\sqrt{f_x^2+f_y^2+1}\,dA$. Here $S$ is the disk $x^2+y^2\le 9$, which suggests polar coordinates.

## Solution

The designated part $G$ of the surface projects onto the circular region $S$ inside the circle $x^2+y^2=9$. Let $f(x,y)=x^2+y^2$. Then $f_x=2x$, $f_y=2y$, and

$$A(G) = \iint_S\sqrt{4x^2+4y^2+1}\,dA.$$

The shape of $S$ suggests use of polar coordinates:

$$A(G) = \int_0^{2\pi}\int_0^3\sqrt{4r^2+1}\,r\,dr\,d\theta = \int_0^{2\pi}\frac{1}{8}\left[\frac{2}{3}(4r^2+1)^{3/2}\right]_0^3 d\theta = \int_0^{2\pi}\frac{1}{12}\left(37^{3/2}-1\right)d\theta = \frac{\pi}{6}\left(37^{3/2}-1\right) \approx 117.32.$$
