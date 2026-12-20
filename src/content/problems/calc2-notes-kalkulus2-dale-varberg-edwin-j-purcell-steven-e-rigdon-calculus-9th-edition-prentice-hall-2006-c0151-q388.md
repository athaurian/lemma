---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q388
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q388.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$h(x) = \frac{|x|-x}{2}\,(x^2-x+6)$$

## Hint

The factor $\frac{|x|-x}{2}$ equals $0$ when $x \ge 0$ and $-x$ when $x < 0$, so $h$ is a piecewise polynomial. Simplify first, then differentiate.

## Solution

Since $\frac{|x|-x}{2} = 0$ for $x \ge 0$ and $\frac{|x|-x}{2} = -x$ for $x < 0$,
$$h(x) = \begin{cases} -x^3 + x^2 - 6x, & x < 0 \\ 0, & x \ge 0 \end{cases}$$
The domain is $(-\infty,\infty)$ and the only intercept is $(0,0)$.

For $x > 0$: $h = 0$, so $h' = h'' = 0$.
For $x < 0$:
$$h'(x) = -3x^2 + 2x - 6.$$
The discriminant $4 - 72 < 0$ and the leading coefficient is negative, so $h'(x) < 0$ on $(-\infty,0)$: $h$ is decreasing there, from $+\infty$ down to $h(0) = 0$.
$$h''(x) = -6x + 2 > 0 \text{ for } x < 0,$$
so the left part is concave up, ending at the point $(0,0)$ where the graph becomes the horizontal axis.

Sketch: a decreasing, concave-up arc in the second quadrant meeting the origin, then a flat segment along the positive axis.

$$\boxed{h(x)=-x^3+x^2-6x \text{ for } x<0, \quad h(x)=0 \text{ for } x \ge 0, \quad \text{decreasing on } (-\infty,0), \text{ concave up there}}$$
