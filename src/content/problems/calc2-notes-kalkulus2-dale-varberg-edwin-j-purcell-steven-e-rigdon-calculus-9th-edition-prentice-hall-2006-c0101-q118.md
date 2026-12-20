---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q118
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q118.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 107 / book p. 98)"
has_diagram: false
---

## Problem

A business is prospering in such a way that its total (accumulated) profit after $t$ years is $1000t^2$ dollars.

(a) How much did the business make during the third year (between $t = 2$ and $t = 3$)?
(b) What was its average rate of profit during the first half of the third year, between $t = 2$ and $t = 2.5$? (The rate will be in dollars per year.)
(c) What was its instantaneous rate of profit at $t = 2$?

## Hint

Profit made over an interval is $P(b) - P(a)$, the average rate divides that by $b - a$, and the instantaneous rate is the limit of the difference quotient.

## Solution

With $P(t) = 1000t^2$:

(a) $P(3) - P(2) = 9000 - 4000 = 5000$ dollars.

(b) $\dfrac{P(2.5) - P(2)}{0.5} = \dfrac{6250 - 4000}{0.5} = 4500$ dollars per year.

(c) The instantaneous rate at $t = 2$ is
$$\lim_{h \to 0} \frac{1000(2 + h)^2 - 4000}{h} = \lim_{h \to 0} (4000 + 1000h) = 4000$$
dollars per year.
