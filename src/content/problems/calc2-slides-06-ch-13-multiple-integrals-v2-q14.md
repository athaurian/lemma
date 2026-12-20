---
id: "calc2-slides-06-ch-13-multiple-integrals-v2-q14"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-Ch 13 Multiple Integrals"
paper_slug: "calc2-slides-06-ch-13-multiple-integrals-v2"
question_number: 14
question_label: "Example 1 (Section 13.7)"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-13-multiple-integrals-v2-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/7. Integral Lipat/06-Ch 13 Multiple Integrals-v2.pdf (p. 44)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Evaluate
$$\iiint_B x^2yz\,dV,$$
where $B$ is the box
$$B=\{(x,y,z):1\le x\le 2,\ 0\le y\le 1,\ 0\le z\le 2\}.$$

## Hint

Over a box the triple integral factors into a product of three single integrals, or simply integrate in any order.

## Solution

$$\iiint_B x^2yz\,dV = \int_0^2\int_0^1\int_1^2 x^2yz\,dx\,dy\,dz = \int_0^2\int_0^1\left[\frac{1}{3}x^3yz\right]_1^2 dy\,dz = \int_0^2\int_0^1\frac{7}{3}yz\,dy\,dz$$
$$= \frac{7}{3}\int_0^2\left[\frac{1}{2}y^2z\right]_0^1 dz = \frac{7}{3}\int_0^2\frac{1}{2}z\,dz = \frac{7}{6}\left[\frac{z^2}{2}\right]_0^2 = \frac{7}{3}.$$
There are six possible orders of integration. Every one of them yields the answer $\frac{7}{3}$.
