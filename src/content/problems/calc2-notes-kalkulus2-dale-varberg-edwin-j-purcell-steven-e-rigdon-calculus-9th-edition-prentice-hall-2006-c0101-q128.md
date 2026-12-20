---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q128
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q128.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 108 / book p. 99)"
has_diagram: false
---

## Problem

The rate of change of electric charge with respect to time is called **current**. Suppose that $\frac{1}{3}t^3 + t$ coulombs of charge flow through a wire in $t$ seconds. Find the current in amperes (coulombs per second) after 3 seconds. When will a 20-ampere fuse in the line blow?

## Hint

Current is the derivative of the charge. Compute it from the limit of the difference quotient, evaluate at $t = 3$, then solve $I(t) = 20$.

## Solution

The current is the derivative of the charge $Q(t) = \frac{1}{3}t^3 + t$:
$$\lim_{h \to 0} \frac{\frac{1}{3}(t + h)^3 + (t + h) - \left(\frac{1}{3}t^3 + t\right)}{h} = \lim_{h \to 0} \left(t^2 + th + \frac{h^2}{3} + 1\right) = t^2 + 1.$$
After 3 seconds the current is $9 + 1 = 10$ amperes.

The fuse blows when $t^2 + 1 = 20$, that is $t^2 = 19$, so $t = \sqrt{19} \approx 4.36$ seconds.
