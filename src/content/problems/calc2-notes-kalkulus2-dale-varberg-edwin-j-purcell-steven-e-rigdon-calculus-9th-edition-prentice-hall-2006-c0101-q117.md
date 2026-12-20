---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q117
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q117.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 107 / book p. 98)"
has_diagram: false
---

## Problem

A certain bacterial culture is growing so that it has a mass of $\frac{1}{2}t^2 + 1$ grams after $t$ hours.

(a) How much did it grow during the interval $2 \le t \le 2.01$?
(b) What was its average growth rate during the interval $2 \le t \le 2.01$?
(c) What was its instantaneous growth rate at $t = 2$?

## Hint

Use $m(t) = \frac{1}{2}t^2 + 1$. Part (a) is a difference of masses, (b) divides it by the length of the interval, and (c) takes the limit of the difference quotient at $t = 2$.

## Solution

With $m(t) = \frac{1}{2}t^2 + 1$:

(a) $m(2.01) - m(2) = (2.02005 + 1) - (2 + 1) = 0.02005$ grams.

(b) $\dfrac{m(2.01) - m(2)}{0.01} = \dfrac{0.02005}{0.01} = 2.005$ grams per hour.

(c) The instantaneous growth rate at $t = 2$ is
$$\lim_{h \to 0} \frac{\frac{1}{2}(2 + h)^2 + 1 - 3}{h} = \lim_{h \to 0} \left(2 + \frac{h}{2}\right) = 2$$
grams per hour.
