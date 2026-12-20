---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q633
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 33
question_label: '33'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q633.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

An object thrown directly upward is at a height of $s = -16t^2 + 48t + 256$ feet after $t$ seconds (see Example 4).

(a) What is its initial velocity?
(b) When does it reach its maximum height?
(c) What is its maximum height?
(d) When does it hit the ground?
(e) With what speed does it hit the ground?

## Hint

Velocity is $v = s' = -32t + 48$. The maximum height occurs when $v = 0$, and the object is on the ground when $s = 0$.

## Solution

$$v(t) = s'(t) = -32t + 48$$

(a) $v(0) = 48$ feet per second.

(b) $v(t) = 0$ when $t = \dfrac{48}{32} = \dfrac{3}{2}$ seconds.

(c) $s\left(\dfrac{3}{2}\right) = -16\cdot\dfrac{9}{4} + 48\cdot\dfrac{3}{2} + 256 = -36 + 72 + 256 = 292$ feet.

(d) Solve $s = 0$:

$$-16t^2 + 48t + 256 = 0 \quad\Rightarrow\quad t^2 - 3t - 16 = 0 \quad\Rightarrow\quad t = \dfrac{3 \pm \sqrt{73}}{2}$$

The positive root is $t = \dfrac{3 + \sqrt{73}}{2} \approx 5.77$ seconds.

(e) At that time

$$v = -32\cdot\dfrac{3 + \sqrt{73}}{2} + 48 = -16(3 + \sqrt{73}) + 48 = -16\sqrt{73}$$

so the speed is $16\sqrt{73} \approx 136.7$ feet per second.
