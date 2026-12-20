---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q116
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q116.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 107 / book p. 98)"
has_diagram: false
---

## Problem

If a particle moves along a coordinate line so that its directed distance from the origin after $t$ seconds is $(-t^2 + 4t)$ feet, when did the particle come to a momentary stop (i.e., when did its instantaneous velocity become zero)?

## Hint

Compute the instantaneous velocity as the limit of the difference quotient, then set it equal to zero.

## Solution

With $s(t) = -t^2 + 4t$ the instantaneous velocity is
$$\lim_{h \to 0} \frac{(-(t + h)^2 + 4(t + h)) - (-t^2 + 4t)}{h} = \lim_{h \to 0} (-2t - h + 4) = -2t + 4.$$
The particle stops when $-2t + 4 = 0$, that is at $t = 2$ seconds.
