---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q401
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 35
question_label: '35'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q401.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

Graph $y = \cos x$ and its linear approximation $L(x) = -x + \pi/2$ at $x = \pi/2$.

## Hint

Check the tangency: at $x = \pi/2$, $\cos x = 0$ and its slope is $-\sin(\pi/2) = -1$, which matches the slope of $L$.

## Solution

At $x = \pi/2$: $\cos(\pi/2) = 0$ and $(\cos x)' = -\sin x$ has value $-1$. The linear approximation is
$$L(x) = 0 - 1\left(x - \tfrac{\pi}{2}\right) = -x + \tfrac{\pi}{2},$$
the tangent line to the cosine curve at $x = \pi/2$.

Graphs: the line passes through $(\pi/2, 0)$ with slope $-1$, touching the cosine curve there. Since
$$h(x) = \cos x - \left(\tfrac{\pi}{2} - x\right) = \cos x + x - \tfrac{\pi}{2}, \qquad h'(x) = 1 - \sin x \ge 0,$$
$h$ is increasing with $h(\pi/2) = 0$. Hence $\cos x < -x + \pi/2$ for $x < \pi/2$ and $\cos x > -x + \pi/2$ for $x > \pi/2$: the cosine curve lies below the line on the left of the tangency point and above it on the right, while it stays bounded between $-1$ and $1$ and the line slopes down without bound.

$$\boxed{L(x) = -x + \tfrac{\pi}{2}, \text{ tangent to } y = \cos x \text{ at } \left(\tfrac{\pi}{2}, 0\right)}$$
