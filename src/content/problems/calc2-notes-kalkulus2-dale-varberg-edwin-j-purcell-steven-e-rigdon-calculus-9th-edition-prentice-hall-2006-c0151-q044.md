---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q044
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 44
question_label: '44'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q044.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

In Problems 37-44, find the linear approximation to the given functions at the specified points. Plot the function and its linear approximation over the indicated interval.

$G(x) = x + \sin 2x$ at $a = \pi/2$, $[0, \pi]$

## Hint

$G'(x) = 1 + 2\cos 2x$. Use $L(x) = G(a) + G'(a)(x - a)$.

## Solution

At $a = \pi/2$, $G(\pi/2) = \pi/2 + \sin\pi = \pi/2$ and

$$G'(x) = 1 + 2\cos 2x, \qquad G'(\pi/2) = 1 + 2\cos\pi = 1 - 2 = -1.$$

Therefore

$$L(x) = \frac{\pi}{2} - \left(x - \frac{\pi}{2}\right) = \pi - x.$$

The plot shows $G$ on $[0, \pi]$ with its tangent line of slope $-1$ at $(\pi/2, \pi/2)$.
