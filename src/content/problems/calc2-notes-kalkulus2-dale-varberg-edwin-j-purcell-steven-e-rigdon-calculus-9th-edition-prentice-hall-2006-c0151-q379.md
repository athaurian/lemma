---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q379
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 13
question_label: '13'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q379.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$h(x) = \frac{x}{x-1}$$

## Hint

Rewrite $h(x) = 1 + \frac{1}{x-1}$: the horizontal asymptote is $y = 1$ and $x = 1$ is a vertical asymptote. Then $h'(x) = -\frac{1}{(x-1)^2}$.

## Solution

The domain is $x \ne 1$. The horizontal asymptote is $y = 1$ and the vertical asymptote is $x = 1$. The intercepts are $h(0) = 0$ (both $x$- and $y$-intercept). There is no symmetry about the $y$-axis or the origin.

$$h'(x) = \frac{(x-1) - x}{(x-1)^2} = -\frac{1}{(x-1)^2} < 0 \text{ for } x \ne 1,$$
so $h$ is decreasing on $(-\infty, 1)$ and on $(1, \infty)$; there are no critical points and no extrema.

$$h''(x) = \frac{2}{(x-1)^3},$$
so $h$ is concave down for $x < 1$ and concave up for $x > 1$; there is no inflection point, since $x = 1$ is not in the domain.

Limits: as $x \to 1^-$, $h(x) \to -\infty$; as $x \to 1^+$, $h(x) \to +\infty$.

Sketch: two decreasing branches of a hyperbola, the left one below $y = 1$, the right one above $y = 1$, crossing the origin.

$$\boxed{\text{decreasing on } (-\infty,1) \text{ and } (1,\infty), \text{ no extrema, } x = 1 \text{ and } y = 1 \text{ asymptotes}}$$
