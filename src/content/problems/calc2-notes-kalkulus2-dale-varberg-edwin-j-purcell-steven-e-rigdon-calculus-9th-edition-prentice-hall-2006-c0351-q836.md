---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q836
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 36
question_label: '36'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 390 / book p. 381)
has_diagram: false
---
## Problem

In Problems 35 and 36, find the intervals on which $f$ is increasing and the intervals on which $f$ is decreasing. Find where the graph of $f$ is concave upward and where it is concave downward. Find any extreme values and points of inflection. Then sketch the graph of $f$.

$$f(x) = \frac{x^{2}}{e^{x}},\qquad -\infty < x < \infty$$

## Hint

Rewrite $f = x^{2}e^{-x}$ and compute $f'$ and $f''$ by the product rule.

## Solution

$f(x) = x^{2}e^{-x}$, so
$$f'(x) = (2x-x^{2})e^{-x} = x(2-x)e^{-x}.$$
This is zero at $x = 0$ and $x = 2$. Since $e^{-x} > 0$, the sign of $f'$ follows $x(2-x)$: negative on $(-\infty,0)$, positive on $(0,2)$, negative on $(2,\infty)$. So $f$ decreases on $(-\infty,0]$ and $[2,\infty)$ and increases on $[0,2]$. There is a local minimum $f(0) = 0$ and a local maximum $f(2) = 4e^{-2}$.

Next,
$$f''(x) = (x^{2}-4x+2)e^{-x},$$
which is zero at $x = 2\pm\sqrt{2}$. The quadratic is positive outside $[2-\sqrt{2}, 2+\sqrt{2}]$ and negative inside, so the graph is concave upward on $(-\infty, 2-\sqrt{2})$ and $(2+\sqrt{2},\infty)$, and concave downward on $(2-\sqrt{2}, 2+\sqrt{2})$. Both $x = 2\pm\sqrt{2}$ are inflection points.

Also $f(x)\to 0$ as $x\to+\infty$ and $f(x)\to+\infty$ as $x\to-\infty$. Sketch: coming from $+\infty$ on the left, falling to the minimum $(0,0)$ (touching the axis), rising to the peak $(2, 4/e^{2})$, then decaying to the asymptote $y = 0$ on the right.
