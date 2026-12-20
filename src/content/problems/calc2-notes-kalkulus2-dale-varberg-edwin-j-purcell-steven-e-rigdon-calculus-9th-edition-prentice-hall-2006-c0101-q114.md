---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q114
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 14
question_label: '14'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q114.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 107 / book p. 98)"
has_diagram: false
---

## Problem

An object travels along a line so that its position $s$ is $s = t^2 + 1$ meters after $t$ seconds.

(a) What is its average velocity on the interval $2 \le t \le 3$?
(b) What is its average velocity on the interval $2 \le t \le 2.003$?
(c) What is its average velocity on the interval $2 \le t \le 2 + h$?
(d) Find its instantaneous velocity at $t = 2$.

## Hint

Average velocity on an interval is the difference quotient of $s(t)$. For (c) expand $(2 + h)^2$ and simplify before dividing by $h$, and (d) is its limit.

## Solution

With $s(t) = t^2 + 1$:

(a) $\dfrac{s(3) - s(2)}{3 - 2} = \dfrac{10 - 5}{1} = 5$ meters per second.

(b) $\dfrac{s(2.003) - s(2)}{0.003} = \dfrac{4.012009 - 4}{0.003} = 4.003$ meters per second.

(c) $\dfrac{s(2 + h) - s(2)}{h} = \dfrac{4h + h^2}{h} = 4 + h$ meters per second (for $h \neq 0$).

(d) $\lim_{h \to 0} (4 + h) = 4$ meters per second.
