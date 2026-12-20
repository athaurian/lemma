---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q06"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 6
question_label: "Example 2 (Section 13.4)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (pp. 25-26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Evaluate
$$\iint_S y\,dA$$
where $S$ is the region in the first quadrant that is outside the circle $r=2$ and inside the cardioid $r=2(1+\cos\theta)$ (see Figure 7).

## Hint

The region is $r$-simple: for fixed $\theta$, $r$ runs from the circle to the cardioid, and $\theta$ runs from $0$ to $\pi/2$. Use $y=r\sin\theta$ and $dA=r\,dr\,d\theta$.

## Solution

Since $S$ is an $r$-simple set, we write the integral as an iterated polar integral with $r$ as the inner variable. For fixed $\theta$, $r$ runs from $2$ to $2(1+\cos\theta)$, and $\theta$ runs from $0$ to $\pi/2$. With $y=r\sin\theta$,
$$\iint_S y\,dA = \int_0^{\pi/2}\int_2^{2(1+\cos\theta)}(r\sin\theta)\,r\,dr\,d\theta$$
$$= \int_0^{\pi/2}\left[\frac{r^3}{3}\sin\theta\right]_2^{2(1+\cos\theta)}d\theta = \frac{8}{3}\int_0^{\pi/2}\left[(1+\cos\theta)^3\sin\theta-\sin\theta\right]d\theta$$
$$= \frac{8}{3}\left[-\frac{1}{4}(1+\cos\theta)^4+\cos\theta\right]_0^{\pi/2} = \frac{8}{3}\left[-\frac{1}{4}+0-(-4+1)\right] = \frac{8}{3}\cdot\frac{11}{4} = \frac{22}{3}.$$
