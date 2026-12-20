---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q377
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 11
question_label: '11'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q377.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$f(x) = \frac{x}{x^2+4}$$

## Hint

The denominator never vanishes, so there is no vertical asymptote. The function is odd; find extrema from $f'$ and inflection points from $f''$.

## Solution

The domain is $(-\infty, \infty)$ since $x^2 + 4 > 0$, and $y = 0$ is a horizontal asymptote. Because $f(-x) = -f(x)$, the graph is symmetric about the origin. The only intercept is $(0,0)$.

$$f'(x) = \frac{(x^2+4) - x(2x)}{(x^2+4)^2} = \frac{4 - x^2}{(x^2+4)^2},$$
so the critical points are $x = \pm 2$. Since $f' > 0$ for $|x| < 2$ and $f' < 0$ for $|x| > 2$,
$$f(2) = \tfrac14 \text{ is a local maximum}, \qquad f(-2) = -\tfrac14 \text{ is a local minimum}.$$

$$f''(x) = \frac{2x(x^2 - 12)}{(x^2+4)^3},$$
so $f'' = 0$ at $x = 0, \pm 2\sqrt{3}$, and the concavity changes at each of these points. With $f(0) = 0$ and $f(\pm 2\sqrt{3}) = \pm\tfrac{\sqrt{3}}{8}$, the inflection points are
$$(0,0), \quad \left(2\sqrt{3}, \tfrac{\sqrt{3}}{8}\right), \quad \left(-2\sqrt{3}, -\tfrac{\sqrt{3}}{8}\right).$$

Sketch: the curve comes in from the left just below the $x$-axis, dips to the local minimum $(-2,-\tfrac14)$, rises through the inflection at the origin to the local maximum $(2,\tfrac14)$, and then descends toward the axis again.

$$\boxed{\text{local max } \left(2,\tfrac14\right), \quad \text{local min } \left(-2,-\tfrac14\right), \quad \text{inflections } (0,0), \left(\pm2\sqrt{3}, \pm\tfrac{\sqrt{3}}{8}\right)}$$
