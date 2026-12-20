---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q711
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 11
question_label: '11'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q711.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

Assuming that each equation in Problems 1-12 defines a differentiable function of $x$, find $D_x y$ by implicit differentiation.

11. $xy + \sin(xy) = 1$

## Hint

Differentiate both sides and factor the result as a product of two factors.

## Solution

Differentiating both sides with respect to $x$, using the Chain Rule on $\sin(xy)$:

$$(y + xy')\left(1 + \cos(xy)\right) = 0.$$

On this curve $u = xy$ satisfies $u + \sin u = 1$. If $\cos u = -1$, then $u = (2k + 1)\pi$ for some integer $k$, and $u + \sin u = (2k + 1)\pi$, which is never $1$. So $1 + \cos(xy) \neq 0$ on the curve, and the first factor must vanish:

$$y + xy' = 0 \iff y' = -\frac{y}{x}.$$
