---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q381
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q381.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$f(x) = \frac{(x-1)(x-3)}{(x+1)(x-2)}$$

## Hint

A rational function: find the vertical asymptotes from the zeros of the denominator and the horizontal asymptote from the degrees. Then $f'(x)$ and $f''(x)$ describe the shape between the asymptotes.

## Solution

The domain is $x \ne -1, 2$, with vertical asymptotes $x = -1$ and $x = 2$. Since numerator and denominator are both quadratic, $y = 1$ is the horizontal asymptote. The intercepts are $(1,0)$, $(3,0)$ and $\left(0, -\tfrac32\right)$.

$$f'(x) = \frac{3x^2 - 10x + 11}{(x+1)^2(x-2)^2}.$$
The quadratic $3x^2 - 10x + 11$ has discriminant $100 - 132 < 0$, so it is always positive: $f$ is increasing on each of $(-\infty,-1)$, $(-1,2)$ and $(2,\infty)$, with no extrema.

$$f''(x) = -\frac{6(x-1)(x^2-4x+7)}{(x+1)^3(x-2)^3}.$$
Since $x^2 - 4x + 7 > 0$ for all $x$, the only zero is $x = 1$. Checking signs shows $f$ is concave down on $(-\infty,1)$ (on each side of the pole $x=-1$) and concave up on $(1,2)$ and $(2,\infty)$. Thus $(1, f(1)) = (1,0)$ is an inflection point.

Limits at the poles: $f \to +\infty$ as $x \to -1^-$, $f \to -\infty$ as $x \to -1^+$, $f \to +\infty$ as $x \to 2^-$, and $f \to -\infty$ as $x \to 2^+$. As $x \to \pm\infty$, $f \to 1$.

Sketch: three increasing branches. The left branch approaches $y = 1$ from above at $-\infty$ and rises to $+\infty$ at $x = -1$. The middle branch rises from $-\infty$ through the $x$-intercept $(1,0)$ (concave down, then up) to $+\infty$ at $x = 2$. The right branch rises from $-\infty$ toward $y = 1$.

$$\boxed{\text{increasing on each interval of its domain, no extrema, inflection } (1,0), \text{ asymptotes } x=-1, x=2, y=1}$$
