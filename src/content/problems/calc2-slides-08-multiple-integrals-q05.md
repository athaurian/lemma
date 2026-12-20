---
id: "calc2-slides-08-multiple-integrals-q05"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 08-Multiple Integrals"
paper_slug: "calc2-slides-08-multiple-integrals"
question_number: 5
question_label: "Example 1 (Section 13.4)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-08-multiple-integrals-q05.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/08-Multiple Integrals.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
  - "Figure 4 is a vector drawing and is not reproduced; the polar rectangle is fully described in the statement."
---

## Problem

Find the volume $V$ of the solid above the polar rectangle $R=\{(r,\theta):1\le r\le 3,\ 0\le\theta\le\pi/4\}$ (Figure 4) and under the surface $z=e^{x^2+y^2}$.

## Hint

Convert the integrand to polar coordinates, where $x^2+y^2=r^2$ and $dA = r\,dr\,d\theta$.

## Solution

Since $x^2+y^2=r^2$,

$$V = \iint_R e^{x^2+y^2}\,dA = \int_0^{\pi/4}\left[\int_1^3 e^{r^2}r\,dr\right]d\theta = \int_0^{\pi/4}\left[\frac{1}{2}e^{r^2}\right]_1^3 d\theta = \int_0^{\pi/4}\frac{1}{2}\left(e^9-e\right)d\theta = \frac{\pi}{8}\left(e^9-e\right) \approx 3181.$$

Note how the extra factor of $r$ is just what was needed in order to antidifferentiate $e^{r^2}$.
