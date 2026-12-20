---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q133
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 33
question_label: '33'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q133.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 108 / book p. 99)"
has_diagram: false
---

## Problem

Use a graphing calculator or a CAS to do Problems 31-34.

If a point moves along a line so that its distance $s$ (in feet) from 0 is given by $s = t + t\cos^2 t$ at time $t$ seconds, find its instantaneous velocity at $t = 3$.

## Hint

The instantaneous velocity is the derivative of $s(t)$. Differentiate with the product and chain rules (or a CAS) and substitute $t = 3$.

## Solution

With $s(t) = t + t\cos^2 t$ the instantaneous velocity is
$$v(t) = 1 + \cos^2 t - 2t\cos t\sin t = 1 + \cos^2 t - t\sin 2t.$$
At $t = 3$:
$$v(3) = 1 + \cos^2 3 - 3\sin 6 \approx 1 + 0.9801 + 0.8382 \approx 2.82$$
feet per second.
