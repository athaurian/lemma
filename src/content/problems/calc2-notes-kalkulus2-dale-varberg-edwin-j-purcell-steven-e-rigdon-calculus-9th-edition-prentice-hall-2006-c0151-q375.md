---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q375
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q375.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$g(x) = \frac{x}{x+1}$$

## Hint

This is a rational function: find the vertical asymptote from the zero of the denominator and the horizontal asymptote from the leading terms, then use $g'$ and $g''$.

## Solution

The domain is all $x \ne -1$. Since the numerator and denominator have the same degree, $y = 1$ is a horizontal asymptote, and $x = -1$ is a vertical asymptote. The intercepts are $g(0) = 0$ (both $x$- and $y$-intercept). There is no symmetry about the $y$-axis or the origin.

$$g'(x) = \frac{(x+1) - x}{(x+1)^2} = \frac{1}{(x+1)^2} > 0 \text{ for } x \ne -1,$$
so $g$ is increasing on $(-\infty, -1)$ and on $(-1, \infty)$, with no extrema.

$$g''(x) = -\frac{2}{(x+1)^3},$$
so $g$ is concave up for $x < -1$ and concave down for $x > -1$; there is no inflection point because $-1$ is not in the domain.

Limits: as $x \to -1^-$, $g(x) \to +\infty$, and as $x \to -1^+$, $g(x) \to -\infty$; $g(x) \to 1$ as $x \to \pm\infty$.

Sketch: two branches of a hyperbola, the left branch above $y = 1$ rising from the asymptote, the right branch increasing from $-\infty$ below the horizontal asymptote, crossing the origin.

$$\boxed{\text{increasing on } (-\infty,-1) \text{ and } (-1,\infty), \text{ no extrema, vertical asymptote } x=-1, \text{ horizontal asymptote } y=1}$$
