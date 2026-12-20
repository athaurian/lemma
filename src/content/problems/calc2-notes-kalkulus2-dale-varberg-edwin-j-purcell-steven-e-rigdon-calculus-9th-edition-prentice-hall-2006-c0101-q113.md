---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q113
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 13
question_label: '13'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q113.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 107 / book p. 98)"
has_diagram: false
---

## Problem

Experiment suggests that a falling body will fall approximately $16t^2$ feet in $t$ seconds.

(a) How far will it fall between $t = 0$ and $t = 1$?
(b) How far will it fall between $t = 1$ and $t = 2$?
(c) What is its average velocity on the interval $2 \le t \le 3$?
(d) What is its average velocity on the interval $3 \le t \le 3.01$?
(e) Find its instantaneous velocity at $t = 3$ (see Example 4).

## Hint

Distance fallen is $s(t) = 16t^2$. Each part is a difference of values or a difference quotient, and (e) takes the limit of the difference quotient at $t = 3$.

## Solution

With $s(t) = 16t^2$:

(a) $s(1) - s(0) = 16 - 0 = 16$ feet.

(b) $s(2) - s(1) = 64 - 16 = 48$ feet.

(c) $\dfrac{s(3) - s(2)}{3 - 2} = \dfrac{144 - 64}{1} = 80$ feet per second.

(d) $\dfrac{s(3.01) - s(3)}{0.01} = \dfrac{144.9616 - 144}{0.01} = 96.16$ feet per second.

(e) The instantaneous velocity at $t = 3$ is
$$\lim_{h \to 0} \frac{16(3 + h)^2 - 16 \cdot 9}{h} = \lim_{h \to 0} (96 + 16h) = 96$$
feet per second.
