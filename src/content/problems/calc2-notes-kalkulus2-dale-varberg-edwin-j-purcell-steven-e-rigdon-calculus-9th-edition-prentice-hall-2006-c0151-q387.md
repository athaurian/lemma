---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q387
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 21
question_label: '21'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q387.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$g(x) = \frac{|x|+x}{2}\,(3x+2)$$

## Hint

Since $\frac{|x|+x}{2}$ equals $x$ when $x \ge 0$ and $0$ when $x < 0$, rewrite $g$ as a piecewise polynomial before differentiating.

## Solution

The factor $\frac{|x|+x}{2}$ equals $x$ for $x \ge 0$ and $0$ for $x < 0$, so
$$g(x) = \begin{cases} 3x^2+2x, & x \ge 0 \\ 0, & x < 0 \end{cases}$$
The domain is $(-\infty,\infty)$ and the only intercept is $(0,0)$.

For $x < 0$: $g' = 0$ and $g'' = 0$ (constant).
For $x > 0$: $g'(x) = 6x + 2 > 0$ and $g''(x) = 6 > 0$.

So $g$ is constant on $(-\infty,0)$ and increasing on $(0,\infty)$: the point $(0,0)$ is a local (non-strict) minimum, and the graph is flat along the $x$-axis to the left of the origin, then concave up like a parabola to the right.

Sketch: a horizontal segment on the negative axis meeting, at the origin, a rising parabolic arc.

$$\boxed{g(x)=0 \text{ for } x<0, \quad g(x)=3x^2+2x \text{ for } x \ge 0, \quad \text{minimum at } (0,0)}$$
