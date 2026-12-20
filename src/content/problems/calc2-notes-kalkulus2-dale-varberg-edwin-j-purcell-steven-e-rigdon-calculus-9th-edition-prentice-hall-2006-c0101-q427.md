---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q427
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q427.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 127 / book p. 118)"
has_diagram: false
---

## Problem

Find all points on the graph of $y = 9\sin x\cos x$ where the tangent line is horizontal.

## Hint

Write $y = \dfrac{9}{2}\sin 2x$ and solve $y' = 0$.

## Solution

Since $\sin 2x = 2\sin x\cos x$,
$$y = \frac{9}{2}\sin 2x, \qquad y' = 9\cos 2x.$$

$y' = 0$ when $\cos 2x = 0$, that is $2x = \dfrac{\pi}{2} + k\pi$, or $x = \dfrac{\pi}{4} + \dfrac{k\pi}{2}$ for integers $k$. At these points
$$y = \frac{9}{2}\sin 2x = \frac{9}{2}\sin\left(\frac{\pi}{2} + k\pi\right) = \frac{9}{2}(-1)^k.$$

So the points are
$$\left(\frac{\pi}{4} + \frac{k\pi}{2}, \frac{9}{2}(-1)^k\right) \quad \text{for every integer } k.$$
