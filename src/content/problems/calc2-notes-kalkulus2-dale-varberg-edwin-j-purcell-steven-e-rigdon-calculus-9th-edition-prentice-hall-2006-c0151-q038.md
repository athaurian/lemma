---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q038
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 38
question_label: '38'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q038.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

In Problems 37-44, find the linear approximation to the given functions at the specified points. Plot the function and its linear approximation over the indicated interval.

$g(x) = x^2\cos x$ at $a = \pi/2$, $[0, \pi]$

## Hint

$g'(x) = 2x\cos x - x^2\sin x$. Use $L(x) = g(a) + g'(a)(x - a)$.

## Solution

At $a = \pi/2$, $\cos(\pi/2) = 0$ and $\sin(\pi/2) = 1$, so

$$g(\pi/2) = \frac{\pi^2}{4}\cdot 0 = 0, \qquad g'(\pi/2) = 2\cdot\frac{\pi}{2}\cdot 0 - \frac{\pi^2}{4}\cdot 1 = -\frac{\pi^2}{4}.$$

Therefore

$$L(x) = 0 - \frac{\pi^2}{4}\left(x - \frac{\pi}{2}\right) = \frac{\pi^2}{4}\left(\frac{\pi}{2} - x\right).$$

The plot shows $g$ on $[0, \pi]$ with the tangent line at $(\pi/2, 0)$.
