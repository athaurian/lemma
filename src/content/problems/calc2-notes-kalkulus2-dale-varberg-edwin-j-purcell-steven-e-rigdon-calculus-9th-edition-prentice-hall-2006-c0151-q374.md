---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q374
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 8
question_label: '8'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q374.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$F(s) = \frac{4s^4 - 8s^2 - 12}{3}$$

## Hint

This is an even quartic polynomial; write it as $F(s) = \tfrac43 s^4 - \tfrac83 s^2 - 4$ and use $F'$ and $F''$.

## Solution

$F(s) = \tfrac43 s^4 - \tfrac83 s^2 - 4$ is a polynomial on $(-\infty, \infty)$ with no asymptotes. It is even, so the graph is symmetric about the vertical axis, and $F(s) \to \infty$ as $s \to \pm\infty$. The $y$-intercept is $F(0) = -4$.

$$F'(s) = \frac{16s^3 - 16s}{3} = \frac{16}{3}s\left(s^2 - 1\right),$$
so the critical points are $s = 0, \pm 1$. Sign analysis gives $F' < 0$ on $(-\infty,-1)$ and $(0,1)$, and $F' > 0$ on $(-1,0)$ and $(1,\infty)$. Hence
$$F(0) = -4 \text{ is a local maximum}, \qquad F(\pm 1) = -\tfrac{16}{3} \text{ are local minima}.$$

$$F''(s) = \frac{48s^2 - 16}{3} = 16\left(s^2 - \tfrac13\right),$$
so $F'' > 0$ for $|s| > \tfrac{1}{\sqrt{3}}$ and $F'' < 0$ for $|s| < \tfrac{1}{\sqrt{3}}$. The concavity changes at $s = \pm\tfrac{1}{\sqrt{3}}$, with
$$F\left(\pm\tfrac{1}{\sqrt{3}}\right) = -\tfrac{128}{27},$$
so these are inflection points.

Sketch: a W-shaped curve symmetric about $s = 0$ with a local maximum at $(0,-4)$, minima at $(\pm1, -\tfrac{16}{3})$ and inflection points at $(\pm\tfrac{1}{\sqrt{3}}, -\tfrac{128}{27})$.

$$\boxed{\text{local max } (0,-4), \quad \text{local min } \left(\pm1, -\tfrac{16}{3}\right), \quad \text{inflections } \left(\pm\tfrac{1}{\sqrt{3}}, -\tfrac{128}{27}\right)}$$
