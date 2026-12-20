---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q115
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q115.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 107 / book p. 98)"
has_diagram: false
---

## Problem

Suppose that an object moves along a coordinate line so that its directed distance from the origin after $t$ seconds is $\sqrt{2t + 1}$ feet.

(a) Find its instantaneous velocity at $t = \alpha$, $\alpha > 0$.
(b) When will it reach a velocity of $\frac{1}{2}$ foot per second? (see Example 5.)

## Hint

Rationalize the numerator to evaluate the limit of the difference quotient. For (b) set the velocity equal to $1/2$ and solve for $t$.

## Solution

(a) With $s(t) = \sqrt{2t + 1}$,
$$\lim_{h \to 0} \frac{\sqrt{2(t + h) + 1} - \sqrt{2t + 1}}{h} = \lim_{h \to 0} \frac{2h}{h\left(\sqrt{2(t + h) + 1} + \sqrt{2t + 1}\right)} = \lim_{h \to 0} \frac{2}{\sqrt{2(t + h) + 1} + \sqrt{2t + 1}} = \frac{1}{\sqrt{2t + 1}}.$$
At $t = \alpha$ the instantaneous velocity is $\dfrac{1}{\sqrt{2\alpha + 1}}$ feet per second.

(b) Setting $\dfrac{1}{\sqrt{2t + 1}} = \dfrac{1}{2}$ gives $\sqrt{2t + 1} = 2$, hence $2t + 1 = 4$ and $t = \dfrac{3}{2}$ seconds.
