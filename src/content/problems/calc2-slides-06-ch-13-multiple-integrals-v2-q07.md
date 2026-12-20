---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q07"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 7
question_label: "Example 3 (Section 13.4)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (pp. 27-28)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find the volume of the solid under the surface $z=x^2+y^2$, above the $xy$-plane, and inside the cylinder $x^2+y^2=2y$ (Figure 8).

## Hint

In polar coordinates the cylinder is $r=2\sin\theta$ and the surface is $z=r^2$. By symmetry, double the volume in the first octant over $0\le\theta\le\pi/2$.

## Solution

When $x=r\cos\theta$ and $y=r\sin\theta$, the equation of the surface becomes $z=r^2$ and that of the cylinder becomes $r=2\sin\theta$. From symmetry, we can double the volume in the first octant. Let $S$ denote the region shown in Figure 9. The required volume is
$$V = 2\iint_S (x^2+y^2)\,dA = 2\int_0^{\pi/2}\int_0^{2\sin\theta}r^2\,r\,dr\,d\theta = 2\int_0^{\pi/2}\left[\frac{r^4}{4}\right]_0^{2\sin\theta}d\theta = 8\int_0^{\pi/2}\sin^4\theta\,d\theta$$
$$= 8\left(\frac{3}{8}\cdot\frac{\pi}{2}\right) = \frac{3\pi}{2},$$
where the last integral was evaluated with Formula 113 in the table of integrals at the end of the book.
