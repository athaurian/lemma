---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q715
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q715.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

In Problems 13-18, find the equation of the tangent line at the indicated point (see Example 3).

15. $\sin(xy) = y$, $(\pi/2, 1)$

## Hint

Differentiate implicitly with the Chain Rule on $\sin(xy)$, then evaluate at the point where $\cos(\pi/2) = 0$.

## Solution

Differentiate both sides with respect to $x$:

$$\cos(xy)\left(y + xy'\right) = y'.$$

At $(\pi/2, 1)$ we have $xy = \pi/2$ and $\cos(\pi/2) = 0$, so

$$0 \cdot \left(1 + \frac{\pi}{2}y'\right) = y' \iff y' = 0.$$

The tangent line is horizontal through $(\pi/2, 1)$:

$$y = 1.$$
