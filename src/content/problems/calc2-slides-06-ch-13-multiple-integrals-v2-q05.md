---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q05"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 5
question_label: "Example 1 (Section 13.4)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find the volume $V$ of the solid above the polar rectangle $R=\{(r,\theta):1\le r\le 3,\ 0\le\theta\le\pi/4\}$ (Figure 4) and under the surface $z=e^{x^2+y^2}$.

## Hint

In polar coordinates $x^2+y^2=r^2$ and $dA=r\,dr\,d\theta$. The extra factor $r$ makes the inner integral a substitution with $u=r^2$.

## Solution

Since $x^2+y^2=r^2$,
$$V = \iint_R e^{x^2+y^2}\,dA = \int_0^{\pi/4}\left[\int_1^3 e^{r^2}r\,dr\right]d\theta = \int_0^{\pi/4}\left[\frac{1}{2}e^{r^2}\right]_1^3 d\theta = \int_0^{\pi/4}\frac{1}{2}(e^9-e)\,d\theta = \frac{\pi}{8}(e^9-e)\approx 3181.$$
The extra factor of $r$ is exactly what is needed to antidifferentiate $e^{r^2}$.
