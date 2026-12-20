---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q328"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 49
question_label: "49"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q328.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 44)"
rubric_files: []
has_diagram: false
---

## Problem

Graph $f(x) = (3x - 4)/(x^{2} + x - 6)$ on the domain $[-6, 6]$.

(a) Determine the $x$- and $y$-intercepts.
(b) Determine the range of $f$ for the given domain.
(c) Determine the vertical asymptotes of the graph.
(d) Determine the horizontal asymptote for the graph when the domain is enlarged to the natural domain.

## Hint

Factor the denominator, $x^{2} + x - 6 = (x - 2)(x + 3)$, and study the sign of the derivative and the behavior near each vertical asymptote.

## Solution

The denominator factors as $(x - 2)(x + 3)$, so the natural domain excludes $x = -3$ and $x = 2$.

The derivative is

$$f'(x) = \frac{3(x^{2} + x - 6) - (3x - 4)(2x + 1)}{(x^{2} + x - 6)^{2}} = \frac{-3x^{2} + 8x - 14}{(x^{2} + x - 6)^{2}}$$

The numerator has discriminant $8^{2} - 4(-3)(-14) = -104 < 0$, so $f'(x) < 0$ everywhere: $f$ decreases on each branch of its domain.

- (a) $x$-intercept: $3x - 4 = 0$ gives $\left(\frac{4}{3}, 0\right)$. $y$-intercept: $f(0) = \frac{-4}{-6} = \frac{2}{3}$, the point $\left(0, \frac{2}{3}\right)$.
- (b) On each of the three branches of $(-\infty, -3) \cup (-3, 2) \cup (2, \infty)$ the function is continuous and strictly decreasing. On $[-6, -3)$ it falls from $f(-6) = -\frac{11}{12}$ to $-\infty$, on $(-3, 2)$ it falls from $+\infty$ to $-\infty$, and on $(2, 6]$ it falls from $+\infty$ to $f(6) = \frac{7}{18}$. Since the middle branch already takes every real value, the range on $[-6, 6]$ is all of $\mathbb{R}$.
- (c) $x = -3$ and $x = 2$, where the denominator is zero while the numerator is $3(-3) - 4 = -13 \neq 0$ and $3(2) - 4 = 2 \neq 0$.
- (d) The degree of the numerator ($1$) is less than the degree of the denominator ($2$), so $\lim_{x \to \pm\infty} f(x) = 0$: the horizontal asymptote is $y = 0$.
