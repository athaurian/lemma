---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q372
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 6
question_label: '6'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q372.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$H(t) = t^2(t^2-1)$$

## Hint

Expand to $H(t) = t^4 - t^2$: the function is even, so the analysis on $t \ge 0$ mirrors to the left. Use $H'$ for extrema and $H''$ for inflection points.

## Solution

Expanding, $H(t) = t^4 - t^2$, a polynomial defined on $(-\infty, \infty)$ with no asymptotes. It is even, $H(-t) = H(t)$, so the graph is symmetric about the vertical axis. The $t$-intercepts are $t = 0, \pm 1$, and $H(t) \to \infty$ as $t \to \pm\infty$.

$$H'(t) = 4t^3 - 2t = 2t\left(2t^2 - 1\right) = 4t\left(t - \tfrac{\sqrt{2}}{2}\right)\left(t + \tfrac{\sqrt{2}}{2}\right),$$

so the critical points are $t = 0, \pm\tfrac{\sqrt{2}}{2}$. Testing signs, $H' < 0$ on $(-\infty, -\tfrac{\sqrt{2}}{2})$ and $(0, \tfrac{\sqrt{2}}{2})$, and $H' > 0$ on $(-\tfrac{\sqrt{2}}{2}, 0)$ and $(\tfrac{\sqrt{2}}{2}, \infty)$. Hence
$$H(0) = 0 \text{ is a local maximum}, \qquad H\left(\pm\tfrac{\sqrt{2}}{2}\right) = -\tfrac14 \text{ are local minima}.$$

$$H''(t) = 12t^2 - 2 = 12\left(t^2 - \tfrac16\right),$$
so $H'' > 0$ for $|t| > \tfrac{1}{\sqrt{6}}$ and $H'' < 0$ for $|t| < \tfrac{1}{\sqrt{6}}$. The concavity changes at $t = \pm\tfrac{1}{\sqrt{6}}$, giving inflection points
$$\left(\pm\tfrac{1}{\sqrt{6}}, -\tfrac{5}{36}\right).$$

Sketch: a W-shaped curve symmetric about the vertical axis, with a local maximum at the origin, two equal minima at $t = \pm\tfrac{\sqrt{2}}{2}$ (where it crosses the axis at $\pm 1$), and inflection points between them.

$$\boxed{\text{local max } (0,0), \quad \text{local min } \left(\pm\tfrac{\sqrt{2}}{2}, -\tfrac14\right), \quad \text{inflections } \left(\pm\tfrac{1}{\sqrt{6}}, -\tfrac{5}{36}\right)}$$
