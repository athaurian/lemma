---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q391
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 25
question_label: '25'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q391.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$h(t) = \cos^2 t$$

## Hint

Write $h(t) = \frac{1+\cos 2t}{2}$ or differentiate directly: $h'(t) = -\sin 2t$. The function is even and periodic.

## Solution

The domain is $(-\infty,\infty)$, and since $\cos^2(t+\pi) = \cos^2 t$ the period is $\pi$; $h$ is even, with range $[0,1]$. Using $h(t) = \tfrac12(1+\cos 2t)$:

$$h'(t) = -\sin 2t,$$
which vanishes when $2t = k\pi$, i.e. $t = \tfrac{k\pi}{2}$. Since $h' < 0$ on $(0,\tfrac{\pi}{2})$ and $h' > 0$ on $(\tfrac{\pi}{2},\pi)$,
$$h(k\pi) = 1 \text{ are maxima}, \qquad h\left(\tfrac{\pi}{2}+k\pi\right) = 0 \text{ are minima}.$$

$$h''(t) = -2\cos 2t,$$
so the concavity changes where $\cos 2t = 0$, i.e. $t = \tfrac{\pi}{4} + \tfrac{k\pi}{2}$, where $h = \tfrac12$. These are inflection points; the graph is concave down near the maxima and concave up near the minima.

Sketch: a wave oscillating between $0$ and $1$, period $\pi$, symmetric about the vertical axis, with rounded maxima at height 1 and sharp-looking flat minima at 0 (the zeros are double).

$$\boxed{\text{period } \pi, \text{ maxima } (k\pi,1), \text{ minima } \left(\tfrac{\pi}{2}+k\pi,0\right), \text{ inflections at } t=\tfrac{\pi}{4}+\tfrac{k\pi}{2}}$$
