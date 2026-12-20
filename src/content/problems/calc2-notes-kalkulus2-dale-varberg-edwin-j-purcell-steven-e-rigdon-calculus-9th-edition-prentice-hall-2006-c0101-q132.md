---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q132
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 32
question_label: '32'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q132.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 108 / book p. 99)"
has_diagram: false
---

## Problem

Use a graphing calculator or a CAS to do Problems 31-34.

Draw the graph of $y = f(x) = \sin x \sin^2 2x$. Then find the slope of the tangent line at

(a) $\pi/3$
(b) $2.8$
(c) $\pi$
(d) $4.2$

## Hint

Differentiate $f$ with a CAS (or use the product and chain rules) and evaluate the derivative at each point. The exact value at $\pi/3$ can be checked by hand.

## Solution

With $f(x) = \sin x \sin^2 2x$ the slope at $x$ is
$$f'(x) = \cos x \sin^2 2x + 4\sin x \sin 2x \cos 2x.$$

(a) At $x = \pi/3$: $\dfrac{1}{2}\cdot\dfrac{3}{4} + 4\cdot\dfrac{\sqrt{3}}{2}\cdot\dfrac{\sqrt{3}}{2}\cdot\left(-\dfrac{1}{2}\right) = \dfrac{3}{8} - \dfrac{3}{2} = -\dfrac{9}{8}$.

(b) At $x = 2.8$: approximately $-1.03$.

(c) At $x = \pi$: $(-1)(0) + 0 = 0$.

(d) At $x = 4.2$: approximately $1.19$.
