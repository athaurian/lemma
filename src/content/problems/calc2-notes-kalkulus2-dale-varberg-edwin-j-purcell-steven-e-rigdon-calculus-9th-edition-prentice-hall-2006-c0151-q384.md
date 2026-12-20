---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q384
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q384.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$f(x) = |x|^3$$

Hint: $\frac{d}{dx}|x| = \frac{x}{|x|}$.

## Hint

Since $|x|^3 = x^2|x|$, the function is even. Use the given derivative of $|x|$ to get $f'(x) = 3x|x|$, then differentiate piecewise on $x > 0$ and $x < 0$.

## Solution

Write $f(x) = |x|^3 = x^2|x|$; the domain is $(-\infty,\infty)$. Because $f(-x) = f(x)$, the graph is symmetric about the $y$-axis, $f(x) \ge 0$, and the minimum is $f(0) = 0$.

Using $\frac{d}{dx}|x| = \frac{x}{|x|}$ for $x \ne 0$,
$$f'(x) = 3|x|^2 \cdot \frac{x}{|x|} = 3x|x| = \begin{cases} 3x^2, & x > 0 \\ -3x^2, & x < 0 \end{cases}$$
and $f'(0) = 0$. Thus $f' < 0$ for $x < 0$ and $f' > 0$ for $x > 0$: $f$ is decreasing on $(-\infty,0)$ and increasing on $(0,\infty)$, with a local (and global) minimum at $(0,0)$.

Differentiating once more for $x \ne 0$,
$$f''(x) = 6|x| = \begin{cases} 6x, & x > 0 \\ -6x, & x < 0 \end{cases}$$
(and $f''(0) = 0$), so $f'' \ge 0$ everywhere: the graph is concave up on both sides, and there is no inflection point.

Sketch: a cup-shaped curve symmetric about the $y$-axis, very flat near the origin (tangent to the $x$-axis there), rising steeply like a cubic for large $|x|$.

$$\boxed{\text{minimum } (0,0), \text{ decreasing } x<0, \text{ increasing } x>0, \text{ concave up everywhere}}$$
