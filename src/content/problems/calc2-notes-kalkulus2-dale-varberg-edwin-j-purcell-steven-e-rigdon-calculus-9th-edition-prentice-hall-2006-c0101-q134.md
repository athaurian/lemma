---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q134
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 34
question_label: '34'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q134.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 108 / book p. 99)"
has_diagram: false
---

## Problem

Use a graphing calculator or a CAS to do Problems 31-34.

If a point moves along a line so that its distance $s$ (in meters) from 0 is given by $s = (t + 1)^3/(t + 2)$ at time $t$ minutes, find its instantaneous velocity at $t = 1.6$.

## Hint

Differentiate the quotient with the quotient rule (or a CAS), simplify, and substitute $t = 1.6$.

## Solution

With $s(t) = \dfrac{(t + 1)^3}{t + 2}$ the instantaneous velocity is
$$v(t) = \frac{3(t + 1)^2(t + 2) - (t + 1)^3}{(t + 2)^2} = \frac{(t + 1)^2(2t + 5)}{(t + 2)^2}.$$
At $t = 1.6$:
$$v(1.6) = \frac{(2.6)^2(8.2)}{(3.6)^2} = \frac{55.432}{12.96} \approx 4.28$$
meters per minute.
