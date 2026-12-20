---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q368
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 2
question_label: '2'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q368.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$f(x) = 2x^3 - 3x - 10$$

## Hint

Find the zeros of $f'$ and $f''$: here $f'(x) = 6x^2 - 3$ and $f''(x) = 12x$, then test signs on each interval.

## Solution

$f$ is a polynomial, so its domain is $(-\infty, \infty)$ with no asymptotes. Since $f(-x) = -2x^3 + 3x - 10$ is neither $f(x)$ nor $-f(x)$, there is no symmetry about the $y$-axis or the origin; the $y$-intercept is $f(0) = -10$. As $x \to -\infty$, $f(x) \to -\infty$, and as $x \to \infty$, $f(x) \to \infty$.

$$f'(x) = 6x^2 - 3 = 6\left(x - \tfrac{\sqrt{2}}{2}\right)\left(x + \tfrac{\sqrt{2}}{2}\right),$$

so the critical points are $x = \pm\tfrac{\sqrt{2}}{2}$. Since $f' > 0$ for $|x| > \tfrac{\sqrt{2}}{2}$ and $f' < 0$ for $|x| < \tfrac{\sqrt{2}}{2}$:

$$f\left(-\tfrac{\sqrt{2}}{2}\right) = \sqrt{2} - 10 \text{ is a local maximum}, \qquad f\left(\tfrac{\sqrt{2}}{2}\right) = -\sqrt{2} - 10 \text{ is a local minimum}.$$

$$f''(x) = 12x,$$

so $f$ is concave down for $x < 0$, concave up for $x > 0$, and $(0, -10)$ is an inflection point.

Sketch: the graph descends from the far lower left to the local maximum $(-\tfrac{\sqrt{2}}{2}, \sqrt{2}-10)$, falls through $(0,-10)$ to the local minimum $(\tfrac{\sqrt{2}}{2}, -\sqrt{2}-10)$, and then rises indefinitely.

$$\boxed{\text{local max } \left(-\tfrac{\sqrt{2}}{2}, \sqrt{2}-10\right), \quad \text{local min } \left(\tfrac{\sqrt{2}}{2}, -\sqrt{2}-10\right), \quad \text{inflection } (0,-10)}$$
