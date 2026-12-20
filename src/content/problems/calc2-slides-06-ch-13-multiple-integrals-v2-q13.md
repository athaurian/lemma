---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q13"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 13
question_label: "Example 2 (Section 13.6)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (p. 40)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find the area of the surface $z=x^2+y^2$ below the plane $z=9$.

## Hint

For $z=f(x,y)$ over a region $S$, $A(G)=\iint_S\sqrt{f_x^2+f_y^2+1}\,dA$. The projection here is the disk $x^2+y^2\le 9$, so polar coordinates help.

## Solution

The designated part $G$ of the surface projects onto the circular region $S$ inside the circle $x^2+y^2=9$ (Figure 5). Let $f(x,y)=x^2+y^2$. Then $f_x=2x$, $f_y=2y$, and
$$A(G) = \iint_S\sqrt{4x^2+4y^2+1}\,dA.$$
The shape of $S$ suggests use of polar coordinates:
$$A(G) = \int_0^{2\pi}\int_0^3\sqrt{4r^2+1}\,r\,dr\,d\theta = \int_0^{2\pi}\frac{1}{8}\left[\frac{2}{3}(4r^2+1)^{3/2}\right]_0^3 d\theta = \int_0^{2\pi}\frac{1}{12}(37^{3/2}-1)\,d\theta = \frac{\pi}{6}(37^{3/2}-1)\approx 117.32.$$
