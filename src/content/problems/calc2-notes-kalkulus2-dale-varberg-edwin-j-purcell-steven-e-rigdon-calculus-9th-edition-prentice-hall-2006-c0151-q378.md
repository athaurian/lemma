---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q378
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 12
question_label: '12'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q378.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$\Lambda(\theta) = \frac{\theta^2}{\theta^2+1}$$

## Hint

The denominator is never zero and the function is even with horizontal asymptote $y = 1$. Differentiate to find the single extremum and the inflection points.

## Solution

The domain is $(-\infty, \infty)$ and $y = 1$ is a horizontal asymptote, since $\theta^2/(\theta^2+1) \to 1$ as $\theta \to \pm\infty$. The function is even, $\Lambda(-\theta) = \Lambda(\theta)$, so the graph is symmetric about the vertical axis, and $\Lambda(0) = 0$ is the only intercept. Also $0 \le \Lambda(\theta) < 1$ for all $\theta$.

$$\Lambda'(\theta) = \frac{2\theta(\theta^2+1) - \theta^2(2\theta)}{(\theta^2+1)^2} = \frac{2\theta}{(\theta^2+1)^2},$$
so $\theta = 0$ is the only critical point. Since $\Lambda' < 0$ for $\theta < 0$ and $\Lambda' > 0$ for $\theta > 0$, $\Lambda(0) = 0$ is a local (global) minimum.

$$\Lambda''(\theta) = \frac{2(1 - 3\theta^2)}{(\theta^2+1)^3},$$
so $\Lambda'' = 0$ at $\theta = \pm\tfrac{1}{\sqrt{3}}$, with $\Lambda\left(\pm\tfrac{1}{\sqrt{3}}\right) = \tfrac14$. The curve is concave up for $|\theta| < \tfrac{1}{\sqrt{3}}$ and concave down beyond, so $\left(\pm\tfrac{1}{\sqrt{3}}, \tfrac14\right)$ are inflection points.

Sketch: a bell-shaped-like curve squeezed between $y = 0$ and $y = 1$, symmetric about the vertical axis, with a minimum at the origin and flattening toward $y = 1$ on both sides.

$$\boxed{\text{minimum } (0,0), \quad \text{inflections } \left(\pm\tfrac{1}{\sqrt{3}}, \tfrac14\right), \quad \text{horizontal asymptote } y = 1}$$
