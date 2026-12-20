---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q380
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 14
question_label: '14'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q380.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$P(x) = \frac{1}{x^2+1}$$

## Hint

The denominator is always positive, so the domain is all of $\mathbb{R}$ with $y = 0$ as horizontal asymptote. The function is even; use $P'$ and $P''$.

## Solution

The domain is $(-\infty, \infty)$ and $y = 0$ is a horizontal asymptote. $P$ is even, $P(-x) = P(x)$, so the graph is symmetric about the vertical axis; $P(0) = 1$ is the only intercept, and $0 < P(x) \le 1$ for all $x$.

$$P'(x) = -\frac{2x}{(x^2+1)^2},$$
so $x = 0$ is the only critical point. Since $P' > 0$ for $x < 0$ and $P' < 0$ for $x > 0$, $P(0) = 1$ is a local (and global) maximum.

$$P''(x) = \frac{6x^2 - 2}{(x^2+1)^3} = \frac{2(3x^2 - 1)}{(x^2+1)^3},$$
so $P'' = 0$ at $x = \pm\tfrac{1}{\sqrt{3}}$, where $P = \tfrac34$. The curve is concave down for $|x| < \tfrac{1}{\sqrt{3}}$ and concave up for $|x| > \tfrac{1}{\sqrt{3}}$, so $\left(\pm\tfrac{1}{\sqrt{3}}, \tfrac34\right)$ are inflection points.

Sketch: a symmetric bell-shaped curve with maximum $(0,1)$ at the top, inflection points at $x \approx \pm 0.577$, and descending toward the $x$-axis as $|x|$ grows.

$$\boxed{\text{maximum } (0,1), \quad \text{inflections } \left(\pm\tfrac{1}{\sqrt{3}}, \tfrac34\right), \quad \text{horizontal asymptote } y = 0}$$
